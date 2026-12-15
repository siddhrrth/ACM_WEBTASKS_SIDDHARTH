import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { query as defaultQuery } from './config/db.js';
import { createAuthRouter } from './routes/auth.routes.js';
import { createResourcesRouter } from './routes/resources.routes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export function createApp({ queryFn = defaultQuery } = {}) {
  const app = express();

  const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} not allowed by CORS`));
      },
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', async (_req, res) => {
    try {
      await queryFn('SELECT 1');
      return res.status(200).json({ status: 'ok', database: 'connected' });
    } catch (err) {
      return res.status(500).json({
        status: 'error',
        database: 'disconnected',
        error: err.message,
      });
    }
  });

  app.use('/api/auth', createAuthRouter(queryFn));
  app.use('/api/resources', createResourcesRouter(queryFn));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
