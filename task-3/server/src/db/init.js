import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { pool } from '../config/db.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function initDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set. Copy .env.example to .env and configure it.');
  }

  const schemaSql = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf8');
  const seedSql = await fs.readFile(path.join(__dirname, 'seed.sql'), 'utf8');

  await pool.query(schemaSql);
  await pool.query(seedSql);
  console.log('Database schema initialized and seed data applied.');
}

initDatabase()
  .catch((err) => {
    console.error('Failed to initialize database:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
