import Recruiter, { IRecruiter } from './recruiter.model';
import { NotFoundError } from '../../common/errors/AppError';

export class RecruiterService {
  public static async getProfile(userId: string): Promise<IRecruiter> {
    const recruiter = await Recruiter.findOne({ userId })
      .populate('userId', 'name email')
      .populate('companyId');
    if (!recruiter) {
      throw new NotFoundError('Không tìm thấy thông tin nhà tuyển dụng');
    }
    return recruiter;
  }

  public static async updateProfile(userId: string, updateData: Partial<IRecruiter>): Promise<IRecruiter> {
    const recruiter = await Recruiter.findOneAndUpdate(
      { userId },
      updateData,
      { new: true, upsert: true, runValidators: true }
    );
    return recruiter;
  }
}

export default RecruiterService;
