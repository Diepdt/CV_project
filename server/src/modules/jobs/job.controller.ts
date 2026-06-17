import { Request, Response } from 'express';
import JobService from './job.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';
import Recruiter from '../recruiters/recruiter.model';
import { BadRequestError } from '../../common/errors/AppError';

export class JobController {
  public static createJob = catchAsync(async (req: Request, res: Response) => {
    const recruiterId = req.user!.id;
    
    const recruiter = await Recruiter.findOne({ userId: recruiterId });
    if (!recruiter || !recruiter.companyId) {
      throw new BadRequestError('Bạn cần phải tạo hoặc tham gia công ty trước khi đăng tin tuyển dụng');
    }

    const job = await JobService.createJob(recruiterId, recruiter.companyId.toString(), req.body);
    
    return ApiResponse.success(res, job, 201, 'Đăng tin tuyển dụng thành công');
  });

  public static updateJob = catchAsync(async (req: Request, res: Response) => {
    const recruiterId = req.user!.id;
    const job = await JobService.updateJob(req.params.id, recruiterId, req.body);
    return ApiResponse.success(res, job, 200, 'Cập nhật tin tuyển dụng thành công');
  });

  public static deleteJob = catchAsync(async (req: Request, res: Response) => {
    const recruiterId = req.user!.id;
    await JobService.deleteJob(req.params.id, recruiterId);
    return ApiResponse.success(res, null, 200, 'Xoá tin tuyển dụng thành công');
  });

  public static getJob = catchAsync(async (req: Request, res: Response) => {
    const job = await JobService.getJobById(req.params.id);
    return ApiResponse.success(res, job, 200, 'Tải tin tuyển dụng thành công');
  });

  public static listJobs = catchAsync(async (req: Request, res: Response) => {
    const { jobs, pagination } = await JobService.queryJobs(req.query);
    return ApiResponse.success(res, jobs, 200, 'Tải danh sách tin tuyển dụng thành công', pagination);
  });
}

export default JobController;
