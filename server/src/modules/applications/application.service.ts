import Application, { IApplication } from './application.model';
import { NotFoundError } from '../../common/errors/AppError';

export class ApplicationService {
  public static async applyToJob(candidateId: string, jobId: string, resumeUrl: string): Promise<IApplication> {
    return Application.create({ candidateId, jobId, resumeUrl });
  }

  public static async getApplicationById(id: string): Promise<IApplication> {
    const app = await Application.findById(id)
      .populate('jobId')
      .populate('candidateId', 'name email');
    if (!app) {
      throw new NotFoundError('Không tìm thấy đơn ứng tuyển');
    }
    return app;
  }

  public static async getCandidateApplications(candidateId: string): Promise<IApplication[]> {
    return Application.find({ candidateId }).populate('jobId');
  }

  public static async getJobApplications(jobId: string): Promise<IApplication[]> {
    return Application.find({ jobId }).populate('candidateId', 'name email');
  }

  public static async updateStatus(id: string, status: string): Promise<IApplication> {
    const app = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );
    if (!app) {
      throw new NotFoundError('Không tìm thấy đơn ứng tuyển');
    }
    return app;
  }
}

export default ApplicationService;
