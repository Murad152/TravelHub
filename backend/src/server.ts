// Express server entry — app.ts-də konfiqurasiya olunur
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 4000;

const app = createApp();

app.listen(PORT, () => {
  console.log(`TravelHub API listening on http://localhost:${PORT}/api/v1`);
});