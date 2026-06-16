import { Request, Response } from 'express';
import AIService from './ai.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class AIController {
  public static parse = catchAsync(async (req: Request, res: Response) => {
    const { cvText } = req.body;
    const parsedData = await AIService.parseCV(cvText);
    return ApiResponse.success(res, parsedData, 200, 'Phân tích thông tin CV thành công');
  });

  public static match = catchAsync(async (req: Request, res: Response) => {
    const { cvDetails, jobDetails } = req.body;
    const matchResult = await AIService.matchCVWithJob(cvDetails, jobDetails);
    return ApiResponse.success(res, matchResult, 200, 'Đốisánh CV và tin tuyển dụng thành công');
  });
}

export default AIController;
