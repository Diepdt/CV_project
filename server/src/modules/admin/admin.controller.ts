import { Request, Response } from 'express';
import User from '../users/user.model';
import Job from '../jobs/job.model';
import Application from '../applications/application.model';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class AdminController {
  /**
   * Get administrative system stats overview
   */
  public static getStats = catchAsync(async (req: Request, res: Response) => {
    // Perform parallel counts for database performance
    const [totalUsers, totalJobs, totalApplications] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
    ]);

    const stats = {
      users: totalUsers,
      jobs: totalJobs,
      applications: totalApplications,
      aiMatchesProcessed: 120, // Mock count
    };

    return ApiResponse.success(res, stats, 200, 'Tải thống kê hệ thống thành công');
  });
}

export default AdminController;
