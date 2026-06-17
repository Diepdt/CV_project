import { Request, Response } from 'express';
import User from '../users/user.model';
import Job from '../jobs/job.model';
import Application from '../applications/application.model';
import AILog from './ai-log.model';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class AdminController {
  /**
   * Get administrative system stats overview
   */
  public static getStats = catchAsync(async (req: Request, res: Response) => {
    // Perform parallel counts for database performance
    const [totalUsers, totalJobs, totalApplications, totalAILogs] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
      AILog.countDocuments(),
    ]);

    const stats = {
      users: totalUsers,
      jobs: totalJobs,
      applications: totalApplications,
      aiLogs: totalAILogs,
    };

    return ApiResponse.success(res, stats, 200, 'Tải thống kê hệ thống thành công');
  });

  public static listUsers = catchAsync(async (req: Request, res: Response) => {
    const users = await User.find().select('-password').sort('-createdAt');
    return ApiResponse.success(res, users, 200, 'Tải danh sách người dùng thành công');
  });

  public static updateUserRole = catchAsync(async (req: Request, res: Response) => {
    const { role } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
    return ApiResponse.success(res, user, 200, 'Cập nhật quyền người dùng thành công');
  });

  public static moderateJob = catchAsync(async (req: Request, res: Response) => {
    const { status } = req.body; // e.g. 'active', 'closed', 'rejected'
    const job = await Job.findByIdAndUpdate(req.params.id, { status }, { new: true });
    return ApiResponse.success(res, job, 200, 'Duyệt / Ẩn tin tuyển dụng thành công');
  });

  public static getAILogs = catchAsync(async (req: Request, res: Response) => {
    const logs = await AILog.find().sort('-createdAt').limit(100).populate('userId', 'name email');
    return ApiResponse.success(res, logs, 200, 'Tải AI Logs thành công');
  });
}

export default AdminController;
