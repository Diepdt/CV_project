import { Request, Response } from 'express';
import AIService from './ai.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';
import { BadRequestError } from '../../common/errors/AppError';
import Match from '../matches/match.model';

export class AIController {
  public static analyzeCV = catchAsync(async (req: Request, res: Response) => {
    const { text } = req.body;
    if (!text) {
      throw new BadRequestError('Vui lòng cung cấp nội dung CV (text)');
    }
    const parsedData = await AIService.analyzeCV(text);
    return ApiResponse.success(res, parsedData, 200, 'Phân tích thông tin CV thành công');
  });

  public static analyzeJob = catchAsync(async (req: Request, res: Response) => {
    const { text } = req.body;
    if (!text) {
      throw new BadRequestError('Vui lòng cung cấp nội dung tin tuyển dụng (text)');
    }
    const parsedData = await AIService.analyzeJob(text);
    return ApiResponse.success(res, parsedData, 200, 'Phân tích tin tuyển dụng thành công');
  });

  public static matchCVWithJob = catchAsync(async (req: Request, res: Response) => {
    const { cvData, jobData, candidateId, jobId } = req.body;
    if (!cvData || !jobData) throw new BadRequestError('Vui lòng cung cấp cvData và jobData');
    
    const matchResult = await AIService.matchCVWithJob(cvData, jobData);
    
    if (candidateId && jobId) {
      await Match.findOneAndUpdate(
        { candidateId, jobId },
        { ...matchResult, candidateId, jobId },
        { upsert: true, new: true }
      );
    }

    return ApiResponse.success(res, matchResult, 200, 'Tính điểm độ phù hợp thành công');
  });

  public static improveCV = catchAsync(async (req: Request, res: Response) => {
    const { cvData, jobData } = req.body;
    if (!cvData || !jobData) throw new BadRequestError('Vui lòng cung cấp cvData và jobData');
    
    const suggestions = await AIService.improveCV(cvData, jobData);
    return ApiResponse.success(res, suggestions, 200, 'Phân tích gợi ý cải thiện CV thành công');
  });

  public static generateInterviewQuestions = catchAsync(async (req: Request, res: Response) => {
    const { cvData, jobData } = req.body;
    if (!cvData || !jobData) throw new BadRequestError('Vui lòng cung cấp cvData và jobData');
    
    const questions = await AIService.generateInterviewQuestions(cvData, jobData);
    return ApiResponse.success(res, questions, 200, 'Tạo bộ câu hỏi phỏng vấn thành công');
  });
}

export default AIController;
