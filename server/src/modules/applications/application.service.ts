import Application, { IApplication } from './application.model';
import Job from '../jobs/job.model';
import { NotFoundError, BadRequestError, ConflictError } from '../../common/errors/AppError';
import { QueryHelper } from '../../common/utils/QueryHelper';

export class ApplicationService {
  public static async applyToJob(candidateId: string, jobId: string, resumeUrl: string, coverLetter?: string): Promise<IApplication> {
    const job = await Job.findById(jobId);
    if (!job || !job.isActive || job.status !== 'published') {
      throw new BadRequestError('Tin tuyển dụng này đã đóng hoặc không tồn tại');
    }

    const existingApp = await Application.findOne({ candidateId, jobId });
    if (existingApp) {
      throw new ConflictError('Bạn đã ứng tuyển vị trí này rồi');
    }

    return Application.create({ candidateId, jobId, resumeUrl, coverLetter });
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

  public static async getCandidateApplications(candidateId: string, queryString: any) {
    const baseQuery = Application.find({ candidateId }).populate('jobId');
    
    const filterFeatures = new QueryHelper(baseQuery.clone(), queryString).filter();
    const totalResults = await Application.countDocuments(filterFeatures.query.getFilter());

    const features = new QueryHelper(baseQuery, queryString).filter().sort().limitFields();
    const { page, limit } = features.paginate();
    const applications = await features.query;
    const totalPages = Math.ceil(totalResults / limit);

    return {
      applications,
      pagination: { page, limit, totalResults, totalPages, hasNextPage: page < totalPages, hasPrevPage: page > 1 }
    };
  }

  public static async getJobApplications(jobId: string, queryString: any) {
    const baseQuery = Application.find({ jobId }).populate('candidateId', 'name email');

    const filterFeatures = new QueryHelper(baseQuery.clone(), queryString).filter();
    const totalResults = await Application.countDocuments(filterFeatures.query.getFilter());

    const features = new QueryHelper(baseQuery, queryString).filter().sort().limitFields();
    const { page, limit } = features.paginate();
    const applications = await features.query;
    const totalPages = Math.ceil(totalResults / limit);

    return {
      applications,
      pagination: { page, limit, totalResults, totalPages, hasNextPage: page < totalPages, hasPrevPage: page > 1 }
    };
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
