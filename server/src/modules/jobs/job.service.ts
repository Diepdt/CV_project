import Job, { IJob } from './job.model';
import { QueryHelper } from '../../common/utils/QueryHelper';
import { NotFoundError, ForbiddenError } from '../../common/errors/AppError';

export class JobService {
  /**
   * Post a new job
   */
  public static async createJob(recruiterId: string, companyId: string, jobData: Partial<IJob>): Promise<IJob> {
    return Job.create({ ...jobData, recruiterId, companyId });
  }

  /**
   * Update a job (only by owner)
   */
  public static async updateJob(jobId: string, recruiterId: string, updateData: Partial<IJob>): Promise<IJob> {
    const job = await Job.findById(jobId);
    if (!job) throw new NotFoundError('Không tìm thấy tin tuyển dụng');
    if (job.recruiterId.toString() !== recruiterId) {
      throw new ForbiddenError('Bạn không có quyền chỉnh sửa tin tuyển dụng này');
    }
    
    Object.assign(job, updateData);
    await job.save();
    return job;
  }

  /**
   * Delete a job (only by owner)
   */
  public static async deleteJob(jobId: string, recruiterId: string): Promise<void> {
    const job = await Job.findById(jobId);
    if (!job) throw new NotFoundError('Không tìm thấy tin tuyển dụng');
    if (job.recruiterId.toString() !== recruiterId) {
      throw new ForbiddenError('Bạn không có quyền xoá tin tuyển dụng này');
    }
    
    await Job.findByIdAndDelete(jobId);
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
    let baseQuery = Job.find({ isActive: true, status: 'published' });
    
    // Custom search logic for title or skills
    if (queryString.search) {
      const searchRegex = new RegExp(queryString.search, 'i');
      baseQuery = baseQuery.find({
        $or: [
          { title: searchRegex },
          { requiredSkills: searchRegex }
        ]
      });
    }

    // 1. Get total results matching filter BEFORE paginating
    const filterFeatures = new QueryHelper(baseQuery.clone(), queryString).filter();
    const totalResults = await Job.countDocuments(filterFeatures.query.getFilter());

    // 2. Apply query features
    const features = new QueryHelper(baseQuery.clone().populate('companyId'), queryString)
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
