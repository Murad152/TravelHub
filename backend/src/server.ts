import { env } from './config/env.js';
import { createApp } from './app.js';

const app = createApp();

app.listen(env.PORT, () => {
  console.log(`TravelHub API: http://localhost:${env.PORT}/api/v1`);
});