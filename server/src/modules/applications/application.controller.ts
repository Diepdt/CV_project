import { Request, Response } from 'express';
import ApplicationService from './application.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';
import JobService from '../jobs/job.service';
import { ForbiddenError } from '../../common/errors/AppError';

export class ApplicationController {
  public static apply = catchAsync(async (req: Request, res: Response) => {
    const candidateId = req.user!.id;
    const { jobId, resumeUrl, coverLetter } = req.body;
    
    const app = await ApplicationService.applyToJob(candidateId, jobId, resumeUrl, coverLetter);
    return ApiResponse.success(res, app, 201, 'Nộp đơn ứng tuyển thành công');
  });

  public static getDetails = catchAsync(async (req: Request, res: Response) => {
    const app = await ApplicationService.getApplicationById(req.params.id);
    return ApiResponse.success(res, app, 200, 'Tải chi tiết đơn ứng tuyển thành công');
  });

  public static getMyApplications = catchAsync(async (req: Request, res: Response) => {
    const candidateId = req.user!.id;
    const { applications, pagination } = await ApplicationService.getCandidateApplications(candidateId, req.query);
    return ApiResponse.success(res, applications, 200, 'Tải danh sách đơn đã nộp thành công', pagination);
  });

  public static getJobApplications = catchAsync(async (req: Request, res: Response) => {
    const jobId = req.params.jobId;
    const recruiterId = req.user!.id;
    
    const job = await JobService.getJobById(jobId);
    if ((job.recruiterId as any)._id.toString() !== recruiterId && req.user!.role !== 'admin') {
      throw new ForbiddenError('Bạn không có quyền xem hồ sơ của tin tuyển dụng này');
    }

    const { applications, pagination } = await ApplicationService.getJobApplications(jobId, req.query);
    return ApiResponse.success(res, applications, 200, 'Tải danh sách hồ sơ ứng viên thành công', pagination);
  });

  public static updateStatus = catchAsync(async (req: Request, res: Response) => {
    const { status } = req.body;
    const app = await ApplicationService.updateStatus(req.params.id, status);
    return ApiResponse.success(res, app, 200, 'Cập nhật trạng thái đơn ứng tuyển thành công');
  });
}

export default ApplicationController;
