# Deploy reference (portable / VPS)

> **These files are NOT used by the live studydex.io deployment.**
>
> studydex.io runs on Cloudflare Workers (see the root `README.md` → _Deploy_).
> These configs keep the project portable: PM2 + Nginx + systemd + Certbot for
> `output: "standalone"` on a plain Linux server.

## VPS quick start

```bash
# 1. Build
npm ci && npm run build

# 2. Run under systemd (or PM2 — see ecosystem.config.js)
sudo cp deploy/studydex.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now studydex

# 3. Reverse proxy + TLS
sudo cp deploy/nginx.conf /etc/nginx/sites-available/studydex.io
sudo ln -s /etc/nginx/sites-available/studydex.io /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d studydex.io -d www.studydex.io
```
