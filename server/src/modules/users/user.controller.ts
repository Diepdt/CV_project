import { Request, Response } from 'express';
import UserService from './user.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class UserController {
  /**
   * Get current authenticated user's profile
   */
  public static getProfile = catchAsync(async (req: Request, res: Response) => {
    // req.user is populated by protect middleware
    const userId = req.user!.id;
    const user = await UserService.getUserById(userId);
    
    return ApiResponse.success(res, user, 200, 'Tải hồ sơ người dùng thành công');
  });

  /**
   * Update current user profile
   */
  public static updateProfile = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    // Strip password fields out if they bypass validation (just in case)
    const { name, email } = req.body;
    
    const updatedUser = await UserService.updateUser(userId, { name, email });
    
    return ApiResponse.success(res, updatedUser, 200, 'Cập nhật hồ sơ thành công');
  });
}

export default UserController;
