import { Request, Response, NextFunction, RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env';
import { UnauthorizedError } from '../errors/AppError';
import catchAsync from '../utils/catchAsync';

interface JwtPayload {
  id: string;
  role: 'candidate' | 'recruiter' | 'admin';
  email: string;
}

/**
 * Protect routes - Verification of JWT token in Authorization Header
 */
export const protect: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    let token: string | undefined;

    // 1. Check if token exists in Headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new UnauthorizedError('Bạn chưa đăng nhập. Vui lòng đăng nhập để truy cập.');
    }

    // 2. Verify JWT token
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

    // 3. Attach user payload to request
    req.user = {
      id: decoded.id,
      role: decoded.role,
      email: decoded.email,
    };

    next();
  }
);

export default protect;
