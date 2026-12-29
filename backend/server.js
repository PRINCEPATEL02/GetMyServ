import cors from 'cors';
import express from 'express';
import providersRouter from './routes/providers.js';

const app = express();
const port = process.env.PORT || 5000;
const origin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin, methods: ['GET'] }));
app.use('/api/providers', providersRouter);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

app.listen(port, () => console.log(`API running on http://localhost:${port}`));
