# IR学習システム - セットアップ手順

企業のIR資料をAIで解説し、ビジネスモデルを深く学べるシステムです。

## 必要な環境

- Node.js 18以上
- Python 3.10以上
- npm または yarn

## セットアップ

### 1. 環境変数の設定

```bash
cp .env.example .env
```

`.env` ファイルを開き、以下のAPIキーを設定してください：

| キー | 取得元 |
|------|--------|
| `ANTHROPIC_API_KEY` | https://console.anthropic.com/ |
| `NOTION_API_KEY` | https://www.notion.so/my-integrations |
| `NOTION_DATABASE_ID` | NotionデータベースのURLから取得 |
| `EDINET_API_KEY` | https://disclosure2.edinet-fsa.go.jp/ |

#### Notionデータベースの準備

1. Notionで新しいデータベースを作成
2. インテグレーションをデータベースに接続（「共有」→インテグレーション名を選択）
3. データベースURLの末尾IDを `NOTION_DATABASE_ID` に設定

必要なプロパティ（自動作成されますが、事前に作っておくと確実）：
- `企業名`（タイトル）
- `日付`（日付）
- `メモ`（テキスト）
- `チャット要約`（テキスト）

### 2. FastAPIバックエンド起動

```bash
cd api
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Next.jsフロントエンド起動

```bash
cd app
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

## 使い方

1. **企業名を入力**：上部の検索欄に会社名（例：「トヨタ自動車」）を入力
2. **IR情報を取得**：「IR情報を取得」ボタンをクリック
3. **自動解説を確認**：左パネルにビジネスモデル解説が表示されます
4. **AIにチャット**：右パネルで質問を入力（提案質問ボタンも使えます）
5. **保存**：気に入ったAI回答の「保存する」ボタンでNotionに保存

## X（Twitter）投稿からの起動

X投稿URLを入力フォームに貼り付けると、投稿内の企業情報を自動検出してIR取得を実行します。

## トラブルシューティング

**FastAPIが起動しない場合**
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

**Next.jsが起動しない場合**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

**EDINET APIが取得できない場合**
- 上場企業のみ対応しています
- 非上場企業の場合は公式IRページからのスクレイピングにフォールバックします

## セキュリティについて

- `.env` ファイルはGitに含まれません（`.gitignore`で除外済み）
- APIキーはサーバーサイドのみで使用し、ブラウザに露出しません
- `.env` の内容を他人に共有しないでください
