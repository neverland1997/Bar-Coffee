#!/bin/bash
set -e

cat <<EOF > /var/www/frontend/config.js
window.srConfig = {};
window.srConfig.VERSION = "${BAR_ASSISTANT_VERSION:-bar-coffee-1.0}";
window.srConfig.API_URL = "";
window.srConfig.MEILISEARCH_URL = "/search";
window.srConfig.DEFAULT_LOCALE = "${DEFAULT_LOCALE:-zh-CN}";
window.srConfig.ENV = "production";
window.srConfig.MAILS_ENABLED = false;
window.srConfig.BILLING_ENABLED = false;
window.srConfig.ALLOW_REGISTRATION = "${ALLOW_REGISTRATION:-false}";
window.srConfig.REDIRECT_TO_SSO = false;
EOF
