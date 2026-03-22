# stock-dash（株マーケットダッシュボード）— エージェント向け入口

このフォルダは **fashionhoteljoy.com のサブディレクトリ** に公開する、**税務ツール（`/tax`）とは別の新サイト** 用の作業拠点です。  
ここに書かれたドキュメントだけを読めば、**Git 初期化 → 実装 → サーバー配置 → Nginx / PM2 / ターミナル操作** まで進められる想定です。

## プロトタイプ起動（ローカル）

実装済みの UI プロトタイプは以下で起動できます。

```bash
npm start
```

- 既定URL: `http://localhost:3003/`
- ポート変更: `PORT=3010 npm start`
- サブディレクトリ配下想定で確認: `BASE_PATH=/stock npm start`

## 最初に読む順番

1. [`HANDOVER.md`](./HANDOVER.md) — 目的・既存インフラとの関係・衝突回避
2. [`CONFIG_TEMPLATE.md`](./CONFIG_TEMPLATE.md) — 本番URL・ポート・PM2名など（**実値はここに追記**）
3. [`GIT_AND_TERMINAL.md`](./GIT_AND_TERMINAL.md) — リポジトリ運用とよく使うコマンド
4. [`DEPLOYMENT.md`](./DEPLOYMENT.md) — rsync / PM2 / Nginx の具体手順
5. [`CHECKLIST.md`](./CHECKLIST.md) — 作業チェックリスト

## このフォルダにまだないもの（次エージェントが作る）

- アプリ本体（`server.js` やフロント、`package.json` 等）
- 本番の `config.json` や API キー（秘密情報はリポジトリに入れない）

実装を始めるときは、このディレクトリをプロジェクトルートとして `npm init` 等から進めてください。

## 親リポジトリとの関係

現在、この `stock-dash` は **親フォルダの Git 作業ツリー内** にあります。  
新サイトだけを独立リポジトリにしたい場合は、`stock-dash` を別ディレクトリに移し、`git init` してください（手順は [`GIT_AND_TERMINAL.md`](./GIT_AND_TERMINAL.md)）。

---

**フォルダ名の意味**: *stock*（株）+ *dash*（ダッシュボード）を短くしたネーミングです。
