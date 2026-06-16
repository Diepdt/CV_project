import { Request, Response } from 'express';
import AuthService from './auth.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';
import { env } from '../../config/env';
import { BadRequestError } from '../../common/errors/AppError';

// Helper to set HTTP-only Cookie for Refresh Token
const setRefreshTokenCookie = (res: Response, token: string): void => {
  res.cookie('refreshToken', token, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production', // true in production
    sameSite: 'lax', // CSRF protection
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  });
};

// Helper to clear the Refresh Token Cookie
const clearRefreshTokenCookie = (res: Response): void => {
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
  });
};

export class AuthController {
  /**
   * Register a new user
   */
  public static register = catchAsync(async (req: Request, res: Response) => {
    const { name, email, password, role } = req.body;
    
    const result = await AuthService.register({ name, email, password, role });
    
    // Set HTTP-only Cookie for Refresh Token
    setRefreshTokenCookie(res, result.refreshToken);

    // Return Access Token and User object in response body
    return ApiResponse.success(
      res, 
      { user: result.user, accessToken: result.accessToken }, 
      201, 
      'Đăng ký tài khoản thành công'
    );
  });

  /**
   * Login an existing user
   */
  public static login = catchAsync(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    
    const result = await AuthService.login(email, password);
    
    // Set HTTP-only Cookie for Refresh Token
    setRefreshTokenCookie(res, result.refreshToken);

    // Return Access Token and User object in response body
    return ApiResponse.success(
      res, 
      { user: result.user, accessToken: result.accessToken }, 
      200, 
      'Đăng nhập thành công'
    );
  });

  /**
   * Log out active session
   */
  public static logout = catchAsync(async (req: Request, res: Response) => {
    // req.user is set by protect middleware
    const userId = req.user!.id;
    
    await AuthService.logout(userId);

    // Clear HTTP-only Cookie
    clearRefreshTokenCookie(res);

    return ApiResponse.success(res, null, 200, 'Đăng xuất thành công');
  });

  /**
   * Refresh access token using rolling refresh token in cookies
   */
  public static refresh = catchAsync(async (req: Request, res: Response) => {
    const token = req.cookies?.refreshToken;
    
    if (!token) {
      throw new BadRequestError('Không tìm thấy Refresh Token. Vui lòng đăng nhập lại.');
    }

    const result = await AuthService.refreshSession(token);

    // Set new rolling Refresh Token cookie
    setRefreshTokenCookie(res, result.refreshToken);

    // Return new Access Token in body
    return ApiResponse.success(
      res,
      { user: result.user, accessToken: result.accessToken },
      200,
      'Làm mới mã token thành công'
    );
  });
}

export default AuthController;
