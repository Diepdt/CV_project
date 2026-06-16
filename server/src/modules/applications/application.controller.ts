import { Request, Response } from 'express';
import ApplicationService from './application.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class ApplicationController {
  public static apply = catchAsync(async (req: Request, res: Response) => {
    const candidateId = req.user!.id;
    const { jobId, resumeUrl } = req.body;
    
    const app = await ApplicationService.applyToJob(candidateId, jobId, resumeUrl);
    return ApiResponse.success(res, app, 201, 'Nộp đơn ứng tuyển thành công');
  });

  public static getDetails = catchAsync(async (req: Request, res: Response) => {
    const app = await ApplicationService.getApplicationById(req.params.id);
    return ApiResponse.success(res, app, 200, 'Tải chi tiết đơn ứng tuyển thành công');
  });

  public static getMyApplications = catchAsync(async (req: Request, res: Response) => {
    const candidateId = req.user!.id;
    const list = await ApplicationService.getCandidateApplications(candidateId);
    return ApiResponse.success(res, list, 200, 'Tải danh sách đơn đã nộp thành công');
  });

  public static updateStatus = catchAsync(async (req: Request, res: Response) => {
    const { status } = req.body;
    const app = await ApplicationService.updateStatus(req.params.id, status);
    return ApiResponse.success(res, app, 200, 'Cập nhật trạng thái đơn ứng tuyển thành công');
  });
}

export default ApplicationController;
