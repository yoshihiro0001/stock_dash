# Git とターミナル操作

## 方針

- **秘密情報**（API キー、本番用 `config.json`）はコミットしない
- ルートの [`.gitignore`](./.gitignore) を維持する（必要に応じて追記）

## 新規リポジトリ（このフォルダをルートにする場合）

```bash
cd stock-dash   # 本パッケージをプロジェクトルートにしたディレクトリ
git init
git add .
git commit -m "Initial commit: stock-dash handover and scaffold"
```

リモートを追加して push:

```bash
git remote add origin https://github.com/YOUR_ORG/stock-dash.git
git branch -M main
git push -u origin main
```

## サーバー側で初回取得

```bash
ssh YOUR_USER@fashionhoteljoy.com
sudo mkdir -p /var/www/stock-dash
sudo chown YOUR_USER:YOUR_USER /var/www/stock-dash
cd /var/www/stock-dash
git clone https://github.com/YOUR_ORG/stock-dash.git .
# または deploy 用にサブディレクトリを clone する運用でも可
```

## 更新デプロイ（Git 運用の典型）

**ローカル**

```bash
git add -A
git commit -m "Describe change"
git push origin main
```

**サーバー**

```bash
ssh YOUR_USER@fashionhoteljoy.com
cd /var/www/stock-dash   # CONFIG_TEMPLATE.md の実パスに合わせる
git pull origin main
npm ci --omit=dev   # または npm install --production
pm2 restart stock-dash   # PM2 名は CONFIG に合わせる
```

## 親リポジトリ内にこのフォルダだけ残す場合

親がすでに Git の場合、`stock-dash` を **サブモジュール** にするか、**別フォルダに切り出して独立リポジトリ** にすることを推奨。混在するとデプロイ対象が曖昧になる。

## よく使う確認コマンド

```bash
node -v
npm -v
pm2 list
pm2 logs stock-dash --lines 80
sudo nginx -t
sudo systemctl reload nginx
```
