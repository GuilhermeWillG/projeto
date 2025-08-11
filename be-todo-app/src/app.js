import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { sequelize } from './database/index.js';
import authRoutes from './routes/auth.routes.js';
import taskRoutes from './routes/task.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV !== 'test') {
  app.use(helmet());
  app.use(morgan('dev'));
}

app.use('/', authRoutes);
app.use('/tasks', taskRoutes);

app.get('/health', (_req, res) => res.json({ ok: true }));

export async function initDb() {
  await sequelize.authenticate();
  await sequelize.sync({ force: process.env.NODE_ENV === 'test' });
}

export default app;
