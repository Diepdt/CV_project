import Candidate, { ICandidate } from './candidate.model';
import { NotFoundError } from '../../common/errors/AppError';

export class CandidateService {
  public static async getProfile(userId: string): Promise<ICandidate> {
    const candidate = await Candidate.findOne({ userId }).populate('userId', 'name email');
    if (!candidate) {
      throw new NotFoundError('Không tìm thấy thông tin hồ sơ ứng viên');
    }
    return candidate;
  }

  public static async updateProfile(userId: string, updateData: Partial<ICandidate>): Promise<ICandidate> {
    const candidate = await Candidate.findOneAndUpdate(
      { userId },
      updateData,
      { new: true, upsert: true, runValidators: true }
    );
    return candidate;
  }
}

export default CandidateService;
