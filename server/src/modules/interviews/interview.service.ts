import Interview, { IInterview } from './interview.model';
import { NotFoundError } from '../../common/errors/AppError';

export class InterviewService {
  public static async schedule(interviewData: Partial<IInterview>): Promise<IInterview> {
    return Interview.create(interviewData);
  }

  public static async getInterviewById(id: string): Promise<IInterview> {
    const interview = await Interview.findById(id)
      .populate({
        path: 'applicationId',
        populate: { path: 'jobId' }
      })
      .populate('interviewerId', 'name email');
      
    if (!interview) {
      throw new NotFoundError('Không tìm thấy lịch phỏng vấn');
    }
    return interview;
  }

  public static async updateStatus(id: string, updateData: Partial<IInterview>): Promise<IInterview> {
    const interview = await Interview.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );
    if (!interview) throw new NotFoundError('Không tìm thấy lịch phỏng vấn');
    // Bổ sung gửi thông báo (Notification) nếu cần ở đây
    return interview;
  }

  public static async getInterviewsForUser(userId: string, role: string): Promise<IInterview[]> {
    if (role === 'recruiter' || role === 'admin') {
      return Interview.find({ interviewerId: userId }).populate('applicationId');
    }
    
    // For candidate: need to find interviews where application.candidateId = userId
    // We can do a Mongoose lookup by population or standard query
    return Interview.find().populate({
      path: 'applicationId',
      match: { candidateId: userId }
    });
  }
}

export default InterviewService;
