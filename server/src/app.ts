import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

// Config & Middlewares
import { env } from './config/env';
import requestLogger from './common/middlewares/logger.middleware';
import globalErrorHandler from './common/middlewares/error.middleware';
import { NotFoundError } from './common/errors/AppError';

// Module Routes
import authRoutes from './modules/auth/auth.routes';
import userRoutes from './modules/users/user.routes';
import candidateRoutes from './modules/candidates/candidate.routes';
import recruiterRoutes from './modules/recruiters/recruiter.routes';
import companyRoutes from './modules/companies/company.routes';
import jobRoutes from './modules/jobs/job.routes';
import applicationRoutes from './modules/applications/application.routes';
import interviewRoutes from './modules/interviews/interview.routes';
import skillRoutes from './modules/skills/skill.routes';
import adminRoutes from './modules/admin/admin.routes';
import aiRoutes from './modules/ai/ai.routes';
import matchRoutes from './modules/matches/match.routes';

// Initialize Express App
const app: Application = express();

// 1. Global Pre-middlewares
app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(requestLogger); // Custom request logger
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve static files (like uploaded CVs)
import path from 'path';
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// 2. Base Health Check Route
app.get('/api/status', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Hệ thống Backend hoạt động ổn định',
    timestamp: new Date(),
    env: env.NODE_ENV,
  });
});

// 3. Mount Business Module Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/recruiters', recruiterRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/interviews', interviewRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/matches', matchRoutes);

// 4. Catch-all: Route Not Found Handler (404)
app.use((req: Request, res: Response, next: NextFunction) => {
  next(new NotFoundError(`Đường dẫn yêu cầu không tồn tại: ${req.method} ${req.originalUrl}`));
});

// 5. Global Centralized Error Handler
app.use(globalErrorHandler);

export default app;
