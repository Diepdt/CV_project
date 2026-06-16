import { Request, Response, NextFunction, RequestHandler } from 'express';
import { ForbiddenError, UnauthorizedError } from '../errors/AppError';

/**
 * Restrict route access to specific roles
 * @param roles Array of authorized roles: 'candidate', 'recruiter', 'admin'
 */
export const restrictTo = (...roles: ('candidate' | 'recruiter' | 'admin')[]): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // Check if user object was successfully appended by auth protect middleware
    if (!req.user) {
      return next(new UnauthorizedError('Hệ thống yêu cầu xác thực phiên đăng nhập trước.'));
    }

    // Check if user's role is permitted
    if (!roles.includes(req.user.role)) {
      return next(
        new ForbiddenError('Tài khoản của bạn không được cấp quyền thực hiện chức năng này.')
      );
    }

    next();
  };
};

export default restrictTo;
