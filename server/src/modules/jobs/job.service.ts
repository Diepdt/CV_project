import Job, { IJob } from './job.model';
import { QueryHelper } from '../../common/utils/QueryHelper';
import { NotFoundError } from '../../common/errors/AppError';

export class JobService {
  /**
   * Post a new job
   */
  public static async createJob(recruiterId: string, jobData: Partial<IJob>): Promise<IJob> {
    return Job.create({ ...jobData, recruiterId });
  }

  /**
   * Get a job posting details by ID
   */
  public static async getJobById(id: string): Promise<IJob> {
    const job = await Job.findById(id)
      .populate('recruiterId', 'name email')
      .populate('companyId');
    if (!job) {
      throw new NotFoundError('Không tìm thấy tin tuyển dụng');
    }
    return job;
  }

  /**
   * Query all jobs with advanced filtering, sorting and pagination
   */
  public static async queryJobs(queryString: any) {
    // 1. Get total results matching filter BEFORE paginating
    const filterFeatures = new QueryHelper(Job.find({ isActive: true }), queryString).filter();
    const totalResults = await Job.countDocuments(filterFeatures.query.getFilter());

    // 2. Apply query features
    const features = new QueryHelper(Job.find({ isActive: true }).populate('companyId'), queryString)
      .filter()
      .sort()
      .limitFields();

    // 3. Paginate
    const { page, limit } = features.paginate();
    const jobs = await features.query;

    const totalPages = Math.ceil(totalResults / limit);

    return {
      jobs,
      pagination: {
        page,
        limit,
        totalResults,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }
}

export default JobService;
