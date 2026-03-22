# 次エージェント向けチェックリスト

実装〜本番まで、順にチェックしていく。

## 設計・衝突確認

- [ ] 公開 URL パスを決定（`/kabu` `/tax` と重複しない）
- [ ] 内部ポートを決定（他 PM2 プロセスと重複しない）
- [ ] PM2 プロセス名を決定
- [ ] [`CONFIG_TEMPLATE.md`](./CONFIG_TEMPLATE.md) に実値を記入

## ローカル開発

- [ ] `package.json` / エントリ（例: `server.js`）作成
- [ ] ローカルで起動確認（`PORT=xxxx node server.js` 等）
- [ ] サブディレクトリ前提なら、ベースパス動作をローカルで検証（可能なら）

## Git

- [ ] `.gitignore` 整備（ルートの [`.gitignore`](./.gitignore) を参照）
- [ ] 秘密情報をコミットしていない
- [ ] リモートへ push

## サーバー

- [ ] 配置ディレクトリ作成・権限
- [ ] `npm install --production`（または `npm ci --omit=dev`）
- [ ] PM2 登録・`pm2 save`
- [ ] Nginx `location` 追加・`nginx -t`・`reload`
- [ ] HTTPS でブラウザ確認

## 運用

- [ ] 更新手順（pull + `pm2 restart`）を README か CONFIG に一言残す
- [ ] バックアップが必要なデータ（DB 等）がある場合は方針を決める

## 完了報告時にすること

- [ ] [`CONFIG_TEMPLATE.md`](./CONFIG_TEMPLATE.md) がプレースホルダのままないか最終確認
