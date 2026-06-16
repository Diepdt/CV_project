import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import { ApiResponse } from '../utils/ApiResponse';
import { ZodError } from 'zod';

/**
 * Global Error Handling Middleware
 */
export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  let error = { ...err };
  error.message = err.message || 'Lỗi hệ thống';
  error.statusCode = err.statusCode || 500;

  // Log critical internal server errors
  if (error.statusCode === 500) {
    console.error('[CRITICAL INTERNAL SERVER ERROR]:', err);
  }

  // 1. Handle Mongoose Bad ObjectID (CastError)
  if (err.name === 'CastError') {
    const message = `Giá trị ID "${err.value}" không hợp lệ.`;
    error = new AppError(message, 400);
  }

  // 2. Handle Mongoose Duplicate Key Error (code 11000)
  if (err.code === 11000) {
    const fields = Object.keys(err.keyValue).join(', ');
    const message = `Trường dữ liệu trùng lặp: ${fields}. Vui lòng nhập giá trị khác.`;
    error = new AppError(message, 409);
  }

  // 3. Handle Mongoose ValidationError
  if (err.name === 'ValidationError') {
    const validationErrors = Object.values(err.errors).map((val: any) => val.message);
    const message = `Dữ liệu không đúng định dạng.`;
    error = new AppError(message, 400, validationErrors);
  }

  // 4. Handle Zod validation errors
  if (err instanceof ZodError) {
    const validationErrors = err.errors.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message
    }));
    error = new AppError('Dữ liệu yêu cầu không hợp lệ.', 400, validationErrors);
  }

  // 5. Handle JWT JSON Web Token Errors
  if (err.name === 'JsonWebTokenError') {
    error = new AppError('Mã token không hợp lệ. Vui lòng đăng nhập lại.', 401);
  }

  if (err.name === 'TokenExpiredError') {
    error = new AppError('Mã token đã hết hạn. Vui lòng đăng nhập lại.', 401);
  }

  // Send uniform JSON error response
  ApiResponse.error(
    res,
    error.message,
    error.statusCode,
    error.errors,
    err.stack
  );
};

export default globalErrorHandler;
