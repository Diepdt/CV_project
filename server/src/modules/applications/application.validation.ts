import { z } from 'zod';

export const createApplicationSchema = z.object({
  body: z.object({
    jobId: z.string({ required_error: 'ID tin tuyển dụng là bắt buộc' }),
    resumeUrl: z.string({ required_error: 'Đường dẫn CV là bắt buộc' }).url('Đường dẫn CV không hợp lệ'),
    coverLetter: z.string().optional(),
  }),
});

export const updateApplicationStatusSchema = z.object({
  body: z.object({
    status: z.enum(['pending', 'reviewed', 'shortlisted', 'rejected', 'interview_scheduled', 'hired'], {
      required_error: 'Trạng thái là bắt buộc',
    }),
  }),
});
