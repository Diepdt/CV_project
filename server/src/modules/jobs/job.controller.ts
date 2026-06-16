import { Request, Response } from 'express';
import JobService from './job.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class JobController {
  public static createJob = catchAsync(async (req: Request, res: Response) => {
    // req.user is populated by protect middleware
    const recruiterId = req.user!.id;
    const job = await JobService.createJob(recruiterId, req.body);
    
    return ApiResponse.success(res, job, 201, 'Đăng tin tuyển dụng thành công');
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
