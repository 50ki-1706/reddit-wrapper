# Timeline Reddit

Redditのフィードをタイムライン形式で表示するモダンなWebアプリケーション。

## 概要

このアプリケーションは、Redditの投稿をタイムライン上に表示し、投票数、コメント数、投稿時間などの情報を直感的に確認できるUIを提供します。

## 主な機能

- **タイムライン表示**: Redditの投稿を縦型タイムラインで表示
- **投票数・コメント数**: 各投稿のスコアとコメント数を表示
- **相対時間表示**: 投稿時間を「2時間前」などの相対的な形式で表示
- **外部リンク**: 投稿タイトルをクリックすると元のURLに遷移
- **サブレディット情報**: 投稿元のサブレディットへのリンク

## 技術スタック

| カテゴリ | 技術 |
|--------|------|
| フレームワーク | [TanStack Start](https://tanstack.com/start) |
| API層 | [tRPC](https://trpc.io/) |
| 認証 | [Better Auth](https://www.better-auth.com/)（メール/パスワード認証） |
| データベース | [Drizzle ORM](https://orm.drizzle.team/) + PostgreSQL |
| スタイリング | [Tailwind CSS](https://tailwindcss.com/) v4 |
| テスト | [Vitest](https://vitest.dev/) |
| Lint/Format | [Biome](https://biomejs.dev/) |
| アイコン | [Lucide React](https://lucide.dev/) |
| ストーリーブック | [Storybook](https://storybook.js.org/) |

## データベーススキーマ

### todos テーブル

```typescript
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const todos = pgTable('todos', {
  id: serial().primaryKey(),
  title: text().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})
```

## プロジェクト構造

```
src/
├── components/          # UIコンポーネント
│   ├── Header.tsx         # ヘッダーコンポーネント
│   └── storybook/     # Storybook用コンポーネント
├── db/                  # データベース関連
│   ├── index.ts         # DB接続
│   └── schema.ts          # スキーマ定義
├── integrations/
│   ├── trpc/             # tRPC設定
│   ├── tanstack-query/   # TanStack Query
│   └── better-auth/    # Better Auth
├── lib/
│   ├── auth.ts            # 認証設定
│   ├── auth-client.ts    # クライアント用認証
│   └── utils.ts           # ユーティリティ関数
├── routes/
│   ├── __root.tsx         # ルートレイアウト
│   ├── index.tsx           # メインページ（タイムライン）
│   └── api/
│   └── routeTree.gen.ts    # 自動生成ルート定義
```

## 始め方

### 前提条件

- Node.js 18+
- pnpm
- PostgreSQL データベース

### インストール

```bash
pnpm install
```

### 環境変数の設定

`.env.local` ファイルを作成：

```env
DATABASE_URL=postgresql://user:password@host:5432/dbname
BETTER_AUTH_SECRET=<generate-with-cli>
```

Better Authシークレットの生成：

```bash
pnpm dlx @better-auth/cli secret
```

### 開発サーバーの起動

```bash
pnpm dev
```

アプリケーションは `http://localhost:3000` で起動します。

## その他のコマンド

```bash
pnpm build          # 本番用ビルド
pnpm preview        # ビルドのプレビュー
pnpm test           # テスト実行
pnpm lint            # リント
pnpm format          # フォーマット
pnpm check            # リント+フォーマット
pnpm storybook       # Storybook起動（port 6006）
pnpm db:generate    # マイグレーション生成
pnpm db:migrate      # マイグレーション実行
pnpm db:push         # スキーマをDBに直接プッシュ
pnpm db:studio        # Drizzle Studio起動
```

## tRPC API

### エンドポイント

- `reddit.getFeed` - Redditのフィードを取得
- `todos.list` - Todo一覧を取得
- `todos.add` - Todoを追加

## ライセンス

Private