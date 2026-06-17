import { Request, Response } from 'express';
import Match from './match.model';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class MatchController {
  public static getCandidateMatches = catchAsync(async (req: Request, res: Response) => {
    const candidateId = req.user!.id;
    const matches = await Match.find({ candidateId }).populate('jobId');
    return ApiResponse.success(res, matches, 200, 'Tải danh sách độ phù hợp công việc thành công');
  });

  public static getJobMatches = catchAsync(async (req: Request, res: Response) => {
    const jobId = req.params.jobId;
    const matches = await Match.find({ jobId }).populate('candidateId', 'name email');
    return ApiResponse.success(res, matches, 200, 'Tải danh sách ứng viên phù hợp thành công');
  });
}

export default MatchController;
