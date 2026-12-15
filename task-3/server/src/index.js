import dotenv from 'dotenv';
import { createApp } from './app.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;
const app = createApp();

app.listen(PORT, () => {
  console.log(`Student Resource Hub API listening on http://localhost:${PORT}`);
});
