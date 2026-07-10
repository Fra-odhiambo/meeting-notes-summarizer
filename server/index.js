// This is the entry point of the backend — the file that starts everything.
// Run it with `npm run dev` from inside the server/ folder.

import 'dotenv/config'; // loads variables from .env into process.env
import express from 'express';
import cors from 'cors';
import summariesRouter from './routes/summaries.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware — code that runs on every request before it reaches a route.
app.use(cors()); // allows the frontend (different port/origin) to call this API
app.use(express.json()); // parses incoming JSON request bodies into req.body

// A simple health check — visiting this URL confirms the server is alive.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// All summary-related endpoints live under /api/summaries
app.use('/api/summaries', summariesRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
