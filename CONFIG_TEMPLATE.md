# 本番設定メモ（決定したらここに実値を書く）

**次エージェント / 担当者**: 初回デプロイ時にこのファイルを埋めてください。プレースホルダのまま本番にしないこと。

## URL・パス

| 項目 | プレースホルダ | 実値（追記） |
|------|----------------|--------------|
| 公開 URL | `https://fashionhoteljoy.com/__PATH__` | |
| Nginx `location` プレフィックス | `__PATH__`（先頭スラッシュ付き、例 `/mkt`） | |

**パス命名の注意**: `/kabu`（既存）・`/tax`（税務）と被らない名前にする。

## サーバー上のディレクトリ

| 項目 | プレースホルダ | 実値 |
|------|----------------|------|
| アプリ配置パス | `/var/www/stock-dash`（例） | |
| SSH 接続 | `ユーザー@fashionhoteljoy.com` | |

## Node / PM2

| 項目 | プレースホルダ | 実値 |
|------|----------------|------|
| 内部ポート（`process.env.PORT` 等） | `3003`（例・tax と被らない番号） | |
| PM2 名 | `stock-dash` | |
| エントリ | `server.js`（実装に合わせる） | |

## Nginx

| 項目 | 実値 |
|------|------|
| 設定ファイル | `/etc/nginx/sites-available/fashionhoteljoy.com`（例・環境に合わせる） | |
| SSL | 既存ドメイン証明書を利用（通常は追加不要） | |

## Git リモート（任意）

| 項目 | 実値 |
|------|------|
| origin URL | |

## 参考: 同サーバー上の tax（別プロジェクト）の実例

親リポジトリの `deploy.sh` より（**stock-dash とは別**）:

- リモート: `root@fashionhoteljoy.com:/var/www/tax`
- 公開: `https://fashionhoteljoy.com/tax`
- PM2 名: `tax`

stock-dash では **パス・ポート・PM2 名を別にすること**。
