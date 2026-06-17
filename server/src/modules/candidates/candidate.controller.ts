import { Request, Response } from 'express';
import CandidateService from './candidate.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';
import { BadRequestError } from '../../common/errors/AppError';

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

  public static uploadCV = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    if (!req.file) {
      throw new BadRequestError('Vui lòng chọn file CV để tải lên');
    }
    const cv = await CandidateService.uploadCV(userId, req.file);
    return ApiResponse.success(res, cv, 201, 'Tải lên CV thành công');
  });

  public static getCurrentCV = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const cv = await CandidateService.getCurrentCV(userId);
    return ApiResponse.success(res, cv, 200, 'Lấy thông tin CV hiện tại thành công');
  });

  public static getCVHistory = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const history = await CandidateService.getCVHistory(userId);
    return ApiResponse.success(res, history, 200, 'Lấy lịch sử CV thành công');
  });
}

export default CandidateController;
