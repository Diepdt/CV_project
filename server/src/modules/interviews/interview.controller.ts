import { Request, Response } from 'express';
import InterviewService from './interview.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class InterviewController {
  public static schedule = catchAsync(async (req: Request, res: Response) => {
    const interview = await InterviewService.schedule(req.body);
    return ApiResponse.success(res, interview, 201, 'Lên lịch phỏng vấn thành công');
  });

  public static getDetails = catchAsync(async (req: Request, res: Response) => {
    const interview = await InterviewService.getInterviewById(req.params.id);
    return ApiResponse.success(res, interview, 200, 'Tải chi tiết lịch phỏng vấn thành công');
  });

  public static listMyInterviews = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const role = req.user!.role;
    const list = await InterviewService.getInterviewsForUser(userId, role);
    return ApiResponse.success(res, list, 200, 'Tải danh sách lịch phỏng vấn thành công');
  });

  public static updateStatus = catchAsync(async (req: Request, res: Response) => {
    const updated = await InterviewService.updateStatus(req.params.id, req.body);
    return ApiResponse.success(res, updated, 200, 'Cập nhật trạng thái phỏng vấn thành công');
  });
}

export default InterviewController;
