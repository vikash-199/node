import express from 'express';
import authRoutes from './routes/auth.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { limiter } from './middlewares/rateLimit.middleware.js';
import userRoutes from './routes/user.routes.js';

const app = express();

app.use(express.json());
app.use(limiter);

// API Versioning
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes); // 👈 THIS LINE

// Error Middleware (must be last)
app.use(errorHandler);

export default app;
