import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.routes.js';


const app = express();


// Security & logging
app.use(helmet());
app.use(morgan('dev'));


// Body parsing
app.use(express.json());
app.use(cookieParser());


// CORS (credentials for cookie-based auth)
app.use(
cors({
origin: process.env.FRONTEND_URL?.split(',') || process.env.FRONTEND_URL || 'http://localhost:5173',
credentials: true,
})
);


// Health check
app.get('/health', (_, res) => res.json({ ok: true }));


// Routes
app.use('/api/auth', authRoutes);


const PORT = process.env.PORT || 5000;


// Start server after DB connects
connectDB(process.env.MONGO_URI)
.then(() => {
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
})
.catch((err) => {
console.error('DB connection failed:', err.message);
process.exit(1);
});