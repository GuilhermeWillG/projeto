import dotenv from 'dotenv';
dotenv.config();

import app, { initDb } from './src/app.js';

const port = process.env.PORT || 3000;

initDb()
  .then(() => {
    app.listen(port, () => console.log(`API rodando em http://localhost:${port}`));
  })
  .catch((err) => {
    console.error('Falha ao inicializar o banco:', err);
    process.exit(1);
  });
