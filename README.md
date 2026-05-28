# Sherlock AI

A no-database Next.js app that analyzes uploaded images, screenshots, or pasted chats like a cinematic detective case file.

## Features

- Dark detective-themed landing page
- Image and screenshot upload with file type and size validation
- Manual chat/text evidence input
- Streaming OpenAI analysis through `/api/analyze`
- Structured case file output
- Risk and confidence scores
- PDF export, copy report, and reset case actions
- No auth, no database, no permanent file storage

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style local components
- Framer Motion
- OpenAI API
- jsPDF

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```bash
cp .env.example .env.local
```

3. Add your API key:

```bash
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_TEXT_MODEL=gpt-4.1-mini
OPENAI_VISION_MODEL=gpt-4.1-mini
```

4. Run the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Privacy Model

Sherlock AI does not use a database or authentication. Uploaded files are converted to a temporary in-memory data URL in the browser and sent only to `/api/analyze` for the current request. The app does not store uploaded files permanently.

## API Route

`POST /api/analyze`

Request body:

```json
{
  "text": "optional pasted chat",
  "image": {
    "dataUrl": "data:image/png;base64,...",
    "type": "image/png",
    "size": 12345,
    "name": "screenshot.png"
  }
}
```

The route streams a JSON report as text and validates image type and size before calling OpenAI.
