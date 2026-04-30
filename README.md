# English Learning App

TOEFL iBT旧スコア80点程度を目指す学習者向けの英訳スピーキング学習アプリです。

## Features

- 日本語出題
- 英語回答入力
- iPhone音声入力対応
- AI採点
- 文法フィードバック
- 模範解答表示
- 語彙復習（弱点ベース再出題）
- 学習履歴保存

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Cloudflare Pages
- Cloudflare Pages Functions
- Cloudflare D1
- OpenAI API

## Setup

```bash
npm install
npm run dev
```

## Environment Variables (Cloudflare Secrets)

- `OPENAI_API_KEY`

## D1 Migration

```bash
npx wrangler d1 migrations apply english-learning-db --local
```

## Deploy

1. Connect this GitHub repository to Cloudflare Pages.
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Add secret `OPENAI_API_KEY` in Pages/Workers settings.
5. Push to `main` branch to trigger deployment.
