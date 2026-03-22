# デプロイ手順（fashionhoteljoy.com サブディレクトリ）

`CONFIG_TEMPLATE.md` で決めた **パス・ポート・PM2 名** に読み替えて実行すること。

## 前提

- SSH でサーバーに入れる
- Node.js v18 以上
- Nginx が既に `fashionhoteljoy.com` 用に設定済み
- tax 等の既存アプリと **ポート・location が重複していない**

## 1. ファイルをサーバーへ載せる

### Option A: rsync（親プロジェクトの tax と同様のやり方）

ローカル（プロジェクトルートで）:

```bash
rsync -avz --progress \
  --exclude 'node_modules' \
  --exclude 'data' \
  --exclude '.git' \
  --exclude '.DS_Store' \
  ./ YOUR_USER@fashionhoteljoy.com:/var/www/stock-dash/
```

`data` を除外する場合は、サーバー側で `mkdir -p data` と権限設定を忘れない。

### Option B: Git clone / pull

[`GIT_AND_TERMINAL.md`](./GIT_AND_TERMINAL.md) 参照。

## 2. サーバーで依存関係とディレクトリ

```bash
cd /var/www/stock-dash
npm install --production
mkdir -p data uploads   # 必要なら
```

## 3. PM2

`server.js` は `BASE_PATH`（公開サブディレクトリ）と `PORT` を環境変数で受け取る。本リポジトリでは `ecosystem.config.cjs` に `/stock_dash` と `3003` を定義済み。

```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup    # 未設定なら一度だけ
```

ポートやパスを変える場合は `ecosystem.config.cjs` の `PORT` / `BASE_PATH` を編集してから:

再起動:

```bash
pm2 restart stock-dash --update-env
```

## 4. Nginx（サブディレクトリ → Node）

公開パスを **`/stock_dash`**、内部を `127.0.0.1:3003` とする例。既存 `server { ... }` 内に **追記**（tax の `location /tax` と並列）。

```nginx
location ^~ /stock_dash {
    proxy_pass http://127.0.0.1:3003;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

このアプリは `BASE_PATH=/stock_dash` と上記 Nginx で、リクエストパス `/stock_dash/...` をそのまま Node に渡す想定。静的ファイルは `index.html` の相対パス（`./styles.css` 等）でサブディレクトリ下に解決される。

静的ファイルを Nginx の `alias` で直接配信する場合は、tax の `DEPLOYMENT_GUIDE` にある `/tax/uploads` パターンを参考に、パスだけ置き換える。

### HTTP Basic 認証を付ける例

```nginx
location ^~ /stock_dash {
    auth_basic "Stock Dash";
    auth_basic_user_file /etc/nginx/.htpasswd_stock;
    proxy_pass http://127.0.0.1:3003;
    # ... 以降は上と同じ proxy_set_header
}
```

## 5. 反映

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## 6. 確認

ブラウザで `https://fashionhoteljoy.com/stock_dash/` を開く（末尾スラッシュなしでも `server.js` がルートにフォールバックする）。

## トラブルシューティング

| 現象 | 確認 |
|------|------|
| 502 Bad Gateway | `pm2 list` / `pm2 logs stock-dash`、ポートが Nginx と一致しているか |
| 404（パスのみ） | `location` とアプリのベースパスが一致しているか |
| 静的ファイルが壊れる | `base` href や `express.static` のプレフィックス |

---

**参考ドキュメント（親リポジトリ）**: `TAX_SITE_SETUP_PACKAGE/DEPLOYMENT_GUIDE.md` — tax 向けだが Nginx / PM2 の流れは同型。
