import { Request, Response } from 'express';
import RecruiterService from './recruiter.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class RecruiterController {
  public static getMyProfile = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const profile = await RecruiterService.getProfile(userId);
    return ApiResponse.success(res, profile, 200, 'Tải hồ sơ nhà tuyển dụng thành công');
  });

  public static updateMyProfile = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const profile = await RecruiterService.updateProfile(userId, req.body);
    return ApiResponse.success(res, profile, 200, 'Cập nhật hồ sơ nhà tuyển dụng thành công');
  });
}

export default RecruiterController;
