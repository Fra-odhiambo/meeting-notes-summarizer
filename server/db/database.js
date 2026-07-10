// This file sets up our database.
//
// We're using "lowdb" — a database that stores everything in a single JSON
// file on disk (server/db/data.json). It behaves like a real database
// (you read it, write to it, query it) but has zero setup — no installing
// Postgres/MySQL, no servers to run. That makes it ideal while you're
// learning, and it's still a genuine, working persistence layer.
//
// Later, if you outgrow it (many users, need fast search, etc.), you'd swap
// this file for one that talks to PostgreSQL or SQLite — the rest of the
// app wouldn't need to change, because routes/summaries.js only calls the
// functions exported from here.

import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(__dirname, 'data.json');

// The "shape" of our data: one array called summaries.
const defaultData = { summaries: [] };

const adapter = new JSONFile(file);
const db = new Low(adapter, defaultData);

// lowdb needs to read the file (or create it) before we can use db.data
await db.read();

export default db;
