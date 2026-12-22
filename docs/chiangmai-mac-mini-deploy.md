# 🇹🇭 清迈 Mac mini M4 · 24 小时本地生产部署指南

本指南用于在 **清迈本地 Mac mini M4**（Apple Silicon，固定/准固定 IP）上 7×24 小时部署 **ASEAN / Thailand Market Twin** 后端服务（FastAPI 引擎 + 数据库 + 公网 HTTPS 入口）。

> **为什么清迈 Mac mini M4 是当前最稳的架构：**
> 1. **网络零阻断**：泰国本地直连 Google Gemini API、Google Maps Geocoding、PyPI、npm 与 Cloudflare，无需国内代理或中转。
> 2. **无需 ICP 备案**：直接绑定 `ai.lazzor.com` 或 API 子域名即可对外服务。
> 3. **硬件充足且带主动散热**：M4 芯片单核性能极强、带主动风扇，24 小时挂机不会像无风扇笔记本那样降频。

---

## 一、部署方案选型

| 方案 | 架构 | 常驻内存 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **方案 A（推荐）** | **原生 Python `.venv` + SQLite + `cloudflared`** | **~200–350 MB** | 网页前端继续放 Cloudflare Pages，Mac mini 专注跑 API 与仿真引擎，零虚拟化损耗、最稳定。 |
| **方案 B** | **Docker Desktop (`docker-compose.yml`)** | ~2.5–4 GB | 需要隔离容器环境、或者需要多人高并发写入 PostgreSQL。 |

下面以**最轻稳的方案 A（原生 `launchd` + `cloudflared`）**为主流程；如需 Docker 方式，文末附一键命令。

---

## 二、Mac mini M4 系统防休眠设置（必做）

Mac 默认闲置会休眠断网，24 小时服务必须关闭系统睡眠并开启断电自动重启：

```bash
# 插电状态下永不睡眠 + 断电来电自动开机 + 唤醒网络访问
sudo pmset -a sleep 0 disksleep 0 displaysleep 10 womp 1 autorestart 1
```

建议同时在 **系统设置 → 通用 → 登录项与扩展** 中关闭不必要的后台同步软件（如大型网盘全量同步），并确保接入稳定电源/UPS。

---

## 三、拉取代码与初始化环境

假设代码放在 `/Users/adam/market-twin`（按你新机器实际路径调整）：

```bash
# 1. 安装 Homebrew（如未安装）与 Python 3.12
brew install python@3.12 cloudflared

# 2. 进入项目目录并创建虚拟环境
cd ~/market-twin
python3.12 -m venv .venv
source .venv/bin/activate

# 3. 安装 API 与仿真核心依赖
pip install --upgrade pip
pip install -r apps/api/requirements.txt
```

*(可选)* 如果需要启用电商页面抓取（`crawl4ai`）：
```bash
crawl4ai-setup
```

---

## 四、配置生产环境变量（`.env`）

在 `~/market-twin/.env` 创建配置文件（**注意权限设为仅自己可读 `chmod 600 .env`**）：

```dotenv
# 运行环境
APP_ENV=production
PORT=8080
PYTHONPATH=/Users/adam/market-twin/apps/api:/Users/adam/market-twin/packages
DATA_CATALOG_ROOT=/Users/adam/market-twin/data_catalog

# 本地 SQLite 数据库路径（注意：确保目录存在且有写权限）
DATABASE_URL=sqlite:////Users/adam/market-twin/data/market_twin.db

# 安全密钥（务必替换为随机长字符串，可用 openssl rand -hex 32 生成）
JWT_SECRET_KEY=请替换为32位以上随机密钥
ADMIN_API_KEY=请替换为管理员API密钥

# 跨域白名单（production 模式下必须显式指定，不能用 *）
CORS_ALLOWED_ORIGINS=https://ai.lazzor.com,http://localhost:3000

# 关键：留空表示全部仿真在本地 Mac mini 直接执行，不调度 Google Cloud Run / AWS ECS
ASYNC_RUN_PLAN_CODES=

# Google Gemini API（用于消费者声浪推理；如不填则自动降级，不影响核心 MNL 仿真）
GEMINI_API_KEY=你的_GEMINI_API_KEY

# 地理商圈调研开关（仅做电商选品/定价建议设为 false，减少外部依赖）
GEO_RESEARCH_ENABLED=false
```

创建数据目录并生成随机密钥测试：
```bash
mkdir -p ~/market-twin/data ~/market-twin/logs
chmod 600 ~/market-twin/.env
```

---

## 五、先手动冒烟测试启动

```bash
cd ~/market-twin
set -a && source .env && set +a
.venv/bin/uvicorn app.main:app --app-dir apps/api --host 127.0.0.1 --port 8080
```

另开一个终端验证健康检查：
```bash
curl http://127.0.0.1:8080/v1/health
# 预期返回: {"ok": true, "database": "connected", ...}
```

确认正常后按 `Ctrl+C` 停掉，进入下一步配置开机自启。

---

## 六、配置开机自启与崩溃自动拉起（`launchd`）

### 1. 创建启动包装脚本 `~/market-twin/scripts/start_local_api.sh`

```bash
#!/bin/zsh
set -euo pipefail
cd /Users/adam/market-twin
set -a
source /Users/adam/market-twin/.env
set +a
exec /Users/adam/market-twin/.venv/bin/uvicorn app.main:app \
  --app-dir /Users/adam/market-twin/apps/api \
  --host 127.0.0.1 \
  --port 8080 \
  --workers 2
```

赋予执行权限：
```bash
chmod +x ~/market-twin/scripts/start_local_api.sh
```

> 注：M4 芯片性能很强，日常 `--workers 2` 足以应对多路请求，内存常驻仅约 350–500 MB。

### 2. 注册 macOS `LaunchAgent`

创建 `~/Library/LaunchAgents/com.lazzor.market-twin-api.plist`（把 `/Users/adam` 换成新机器用户名）：

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.lazzor.market-twin-api</string>
  <key>ProgramArguments</key>
  <array>
    <string>/Users/adam/market-twin/scripts/start_local_api.sh</string>
  </array>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>/Users/adam/market-twin/logs/api.out.log</string>
  <key>StandardErrorPath</key>
  <string>/Users/adam/market-twin/logs/api.err.log</string>
</dict>
</plist>
```

加载并启动：
```bash
launchctl load -w ~/Library/LaunchAgents/com.lazzor.market-twin-api.plist
```

日常管理命令：
```bash
# 查看状态
launchctl list | grep market-twin
# 重启服务
launchctl kickstart -k gui/$(id -u)/com.lazzor.market-twin-api
# 查看日志
tail -f ~/market-twin/logs/api.out.log ~/market-twin/logs/api.err.log
```

---

## 七、公网暴露（Cloudflare Tunnel，免路由器端口转发）

即使你清迈有准固定 IP，也强烈建议用 **`cloudflared`（Cloudflare Tunnel）** 把 `127.0.0.1:8080` 映射出去：
- **不需要在清迈路由器折腾端口转发 / 改桥接**
- **自动带 HTTPS 证书**（不用自己管 Nginx + Let's Encrypt 续签）
- **隐藏家里/办公室真实 IP**，且即使以后宽带 IP 偶尔变动也不会断连

```bash
# 1. 登录 Cloudflare（浏览器授权）
cloudflared tunnel login

# 2. 创建隧道
cloudflared tunnel create market-twin-cm

# 3. 绑定域名路由（例如 api.lazzor.com，或保持 ai.lazzor.com/api 走 Cloudflare Worker/Route 转发）
cloudflared tunnel route dns market-twin-cm api.lazzor.com
```

创建 `~/.cloudflared/config.yml`（将 `<TUNNEL_ID>` 替换为上一步输出的 UUID）：

```yaml
tunnel: <TUNNEL_ID>
credentials-file: /Users/adam/.cloudflared/<TUNNEL_ID>.json

ingress:
  - hostname: api.lazzor.com
    service: http://127.0.0.1:8080
  - service: http_status:404
```

注册为系统服务实现开机自启：
```bash
sudo cloudflared service install
sudo launchctl start com.cloudflare.cloudflared
```

---

## 八、如果前端网页（`apps/web`）也想一起放本地

通常主站静态页继续留在 **Cloudflare Pages**（全球 CDN 秒开、零维护成本），只需把 Cloudflare Pages 的环境变量 `NEXT_PUBLIC_API_URL` 指向 `https://api.lazzor.com` 重新部署一次即可。

如果连前端也想放 Mac mini，可直接在本地 build 后起 Node 进程，或直接改用仓库自带的 Docker Compose（需先安装 Docker Desktop）：
```bash
cd ~/market-twin
docker compose up -d --build
```

---

## 九、数据备份与日常维护

1. **SQLite 定时热备份**（防止单文件损坏，每天凌晨 3 点备份并保留最近 14 天）：
   ```bash
   crontab -e
   # 加入以下一行：
   0 3 * * * sqlite3 /Users/adam/market-twin/data/market_twin.db ".backup '/Users/adam/market-twin/data/backup_$(date +\%Y\%m\%d).db'" && find /Users/adam/market-twin/data -name "backup_*.db" -mtime +14 -delete
   ```
2. **注意关闭 GCS 同步噪音**：代码里 `database.py` 启动/关闭时会尝试连 Google Cloud Storage 同步 SQLite（未配置凭证时会自动跳过或打一条 warning，不影响本地读写）。
3. **上线后最终验收**：
   ```bash
   curl https://api.lazzor.com/v1/health
   ```
   返回 `{"ok": true}` 即代表清迈 Mac mini M4 已正式接管云端服务。
