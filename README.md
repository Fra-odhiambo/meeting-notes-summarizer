# Meeting Notes Summarizer

An AI-powered web app that turns raw meeting notes or transcripts into a clean
summary, a list of action items, and a list of key decisions — using the
Google Gemini API. Summaries can be saved, edited, revisited, and deleted.

## Project structure

```
meeting-notes-summarizer/
├── server/     Express backend — talks to the Claude API and stores data
└── client/     React frontend — the UI you interact with in the browser
```

## Running it locally

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
# open .env and paste in your Gemini API key
npm run dev
```

The backend runs at http://localhost:5000

### 2. Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at http://localhost:5173 and talks to the backend
automatically (see `vite.config.js` for the dev proxy).

## Getting a Gemini API key (free, no credit card)

1. Go to https://aistudio.google.com/apikey
2. Sign in with a Google account
3. Click "Create API key"
4. Paste it into `server/.env` as `GEMINI_API_KEY=...`

**Never commit your `.env` file to GitHub.** It's already excluded via `.gitignore`.

Note: the free tier has rate limits (a capped number of requests per minute/day).
That's plenty for building and testing this app — you'd only hit the ceiling
under heavy, sustained real-world traffic.

## Deployment (overview — detailed steps provided separately)

- **Backend** → deploy to Render or Railway (both have a generous free tier
  and support long-running Node servers, which this app needs).
- **Frontend** → deploy to Vercel or Netlify (built for static/React sites).
- Set `GEMINI_API_KEY` as an environment variable on your backend host.
- Set `VITE_API_URL` as an environment variable on your frontend host,
  pointing at your deployed backend's URL + `/api`.
