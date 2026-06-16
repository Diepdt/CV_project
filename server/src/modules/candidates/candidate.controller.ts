import { Request, Response } from 'express';
import CandidateService from './candidate.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class CandidateController {
  public static getMyProfile = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const profile = await CandidateService.getProfile(userId);
    return ApiResponse.success(res, profile, 200, 'Tải hồ sơ ứng viên thành công');
  });

  public static updateMyProfile = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const profile = await CandidateService.updateProfile(userId, req.body);
    return ApiResponse.success(res, profile, 200, 'Cập nhật hồ sơ ứng viên thành công');
  });
}

export default CandidateController;
