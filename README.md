# Bar & Coffee（早 C 晚 A 家庭水吧）

基于 [Bar Assistant](https://github.com/karlomikus/bar-assistant) 与 [Salt Rim](https://github.com/karlomikus/vue-salt-rim) 深度定制的自用版 **意式咖啡 + 家庭酒柜** PWA 应用：

- **共享同一份库存**：牛奶、厚椰乳、橙汁、汤力水、糖浆、浓缩咖啡与基酒统一管理，自动算出当前库存能做什么咖啡与鸡尾酒。
- **内置意式咖啡库**：新增 25 款精品咖啡馆配比意式咖啡（美式、拿铁、澳白、卡布奇诺、可塔朵、短笛、摩卡、Dirty、生椰拿铁、燕麦拿铁、桂花拿铁、西班牙拿铁、海盐焦糖拿铁、香草/榛果拿铁、抹茶鸳鸯 Dirty、橙C美式、汤力浓缩、西西里气泡美式、椰青美式、西柚气泡美式、阿芙佳朵、康宝蓝等）+ 原库 48 款咖酒特调 + 644 款经典鸡尾酒。
- **清爽无私货**：已移除 Paddle 付费订阅、Plausible 统计、Sentry 上报及免费吧台数量限制。
- **一键快捷筛选**：配方列表自带 `全部 / ☕ 意式咖啡 / 🍸 鸡尾酒 / ✨ 咖酒特调 / ✅ 现有库存可做` 快捷切换。
- **后端直出 HTTPS（1443 端口）+ iOS 全屏 PWA**：无需额外搭建反代，无需苹果开发者账号，Safari 添加到主屏幕即独立 App。

---

## 阿里云一键部署步骤

### 1. 准备域名与阿里云安全组
1. 在域名解析处添加一条 **A 记录**，将你的域名（如 `bar.example.com`）指向阿里云服务器公网 IP。
2. 在阿里云控制台 → 云服务器 ECS → **安全组**，新增入方向规则：放行 **TCP `1443`** 端口。

### 2. 放入 SSL 证书
在阿里云 SSL 证书控制台下载 **Nginx 格式** 证书，放到本项目根目录的 `certs/` 文件夹中并重命名为：
- `certs/fullchain.pem`（对应 `.pem` 证书文件）
- `certs/privkey.key`（对应 `.key` 私钥文件）

### 3. 配置环境变量并启动
```bash
cp .env.example .env
# 编辑 .env，填入你的 APP_DOMAIN 和随机 MEILI_MASTER_KEY
nano .env

# 构建并后台启动
docker compose up -d --build
```

### 4. 访问 & 添加到 iPhone 主屏幕（PWA）
1. 在 iPhone **Safari** 中打开：`https://你的域名:1443`
2. 注册你的账号，创建吧台时勾选导入内置数据（即可一键导入全部鸡尾酒 + 25 款意式咖啡）。
3. 注册完成后，将 `.env` 中 `ALLOW_REGISTRATION=false`，执行 `docker compose up -d` 锁定私用。
4. 在 Safari 底部点 **分享 → 添加到主屏幕**，即可获得带定制日系插画图标的 **Bar & Coffee** 全屏独立 App。
