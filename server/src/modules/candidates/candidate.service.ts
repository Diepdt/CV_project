import Candidate, { ICandidate } from './candidate.model';
import CV from '../../models/cv.model';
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

  public static async uploadCV(userId: string, file: Express.Multer.File) {
    const fileUrl = `/uploads/cvs/${file.filename}`;
    
    // Create new CV record
    const newCV = await CV.create({
      candidateId: userId,
      fileName: file.originalname,
      fileUrl: fileUrl,
    });

    // Update candidate profile with latest resumeUrl
    await Candidate.findOneAndUpdate(
      { userId },
      { resumeUrl: fileUrl },
      { upsert: true }
    );

    return newCV;
  }

  public static async getCurrentCV(userId: string) {
    const latestCV = await CV.findOne({ candidateId: userId }).sort({ createdAt: -1 });
    if (!latestCV) {
      throw new NotFoundError('Chưa có CV nào được tải lên');
    }
    return latestCV;
  }

  public static async getCVHistory(userId: string) {
    const cvs = await CV.find({ candidateId: userId }).sort({ createdAt: -1 });
    return cvs;
  }
}

export default CandidateService;
