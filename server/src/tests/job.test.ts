import JobService from '../modules/jobs/job.service';
import Job from '../modules/jobs/job.model';

jest.mock('../modules/jobs/job.model');

describe('JobService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createJob', () => {
    it('should create a job successfully', async () => {
      const mockJobData = { title: 'NodeJS Dev', companyId: '123', recruiterId: '123' };
      (Job.create as jest.Mock).mockResolvedValue({ _id: 'job1', ...mockJobData });

      const result = await JobService.createJob('123', '123', mockJobData as any);
      expect(result).toHaveProperty('_id', 'job1');
      expect(result.title).toBe('NodeJS Dev');
    });
  });

  describe('queryJobs', () => {
    it('should return paginated jobs', async () => {
      const mockJobs = [{ title: 'Job 1' }, { title: 'Job 2' }];
      const mockQuery = {
        clone: jest.fn().mockReturnThis(),
        populate: jest.fn().mockReturnThis(),
        find: jest.fn().mockReturnThis(),
        getFilter: jest.fn().mockReturnValue({}),
        sort: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        then: jest.fn().mockImplementation((cb) => cb(mockJobs)),
      };
      (Job.find as jest.Mock).mockReturnValue(mockQuery);
      (Job.countDocuments as jest.Mock).mockResolvedValue(2);

      const result = await JobService.queryJobs({});
      expect(result.jobs.length).toBe(2);
      expect(result.pagination.totalResults).toBe(2);
    });
  });
});
