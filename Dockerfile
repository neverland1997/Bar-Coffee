# Stage 1: Build Bar & Coffee PWA frontend
FROM node:22-alpine AS frontend-build

ARG BUILD_VERSION=bar-coffee-1.0
WORKDIR /frontend

COPY vue-salt-rim/package.json ./
RUN npm install --legacy-peer-deps --no-audit --no-fund

COPY vue-salt-rim/ ./
RUN sed -i "s/{{VERSION}}/$BUILD_VERSION/g" ./docker/config.js \
    && npm run build-only

# Stage 2: Unified Backend + Built-in HTTPS Nginx + Bar & Coffee PWA
FROM serversideup/php:8.4-fpm-nginx AS app

ENV S6_CMD_WAIT_FOR_SERVICES=1
ENV APP_BASE_DIR=/var/www/cocktails
ENV NGINX_WEBROOT=/var/www/frontend
ENV PHP_OPCACHE_ENABLE=1
ENV PHP_OPCACHE_MAX_ACCELERATED_FILES=20000
ENV PHP_OPCACHE_MEMORY_CONSUMPTION=256
ENV LOG_OUTPUT_LEVEL=error
ENV NGINX_FASTCGI_BUFFERS="16 16k"
ENV NGINX_FASTCGI_BUFFER_SIZE="32k"
ENV SSL_MODE=full

ARG BAR_ASSISTANT_VERSION=bar-coffee-1.0
ENV BAR_ASSISTANT_VERSION=${BAR_ASSISTANT_VERSION}

USER root

RUN install-php-extensions bcmath intl ffi \
    && apt-get update \
    && apt-get install -y --no-install-recommends sqlite3 git libvips42 \
    && apt-get autoremove -y \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/*

USER www-data
WORKDIR ${APP_BASE_DIR}

# Entrypoint scripts & PHP/Nginx config
COPY --chmod=755 ./deploy/init-frontend-config.sh /etc/entrypoint.d/98-frontend-config.sh
COPY --chmod=755 ./bar-assistant/resources/docker/dist/init.sh /etc/entrypoint.d/99-bass.sh
COPY --chmod=755 --chown=www-data:www-data ./deploy/nginx-https-1443.conf /etc/nginx/server-opts.d/99-bass.conf
COPY ./bar-assistant/resources/docker/dist/php.ini /usr/local/etc/php/conf.d/zzz-bass-php.ini

# Install backend PHP dependencies
COPY --chown=www-data:www-data ./bar-assistant/composer.json ./bar-assistant/composer.lock ./
RUN composer install --optimize-autoloader --no-dev --no-scripts

# Copy customized backend source
COPY --chown=www-data:www-data ./bar-assistant/ ./

# Upstream cocktail/ingredient datapack (required for bar create/import + sync)
ADD --chown=www-data:www-data "https://github.com/bar-assistant/data.git" ./resources/data

# Overlay household espresso library (tag: Cafe) + specialty coffee ingredients
COPY --chown=www-data:www-data ./deploy/espresso-datapack/ ./resources/data/data/

RUN composer dump-autoload --optimize \
    && sed -i "s/{{VERSION}}/$BAR_ASSISTANT_VERSION/g" ./docs/openapi-generated.yaml \
    && cp .env.dist .env

# Copy built PWA frontend into unified webroot
COPY --from=frontend-build --chown=www-data:www-data /frontend/dist /var/www/frontend
COPY --from=frontend-build --chown=www-data:www-data /frontend/docker/config.js /var/www/frontend/config.template.js

USER root
RUN docker-php-serversideup-s6-init
USER www-data

HEALTHCHECK --interval=30s --timeout=10s --start-period=45s --retries=3 \
  CMD php-fpm-healthcheck || exit 1

VOLUME ["$APP_BASE_DIR/storage/bar-assistant"]
