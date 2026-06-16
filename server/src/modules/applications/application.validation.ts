import { z } from 'zod';

export const createApplicationSchema = z.object({
  body: z.object({
    jobId: z.string({ required_error: 'ID tin tuyển dụng là bắt buộc' }),
    resumeUrl: z.string({ required_error: 'Đường dẫn CV là bắt buộc' }).url('Đường dẫn CV không hợp lệ'),
  }),
});

export const updateApplicationStatusSchema = z.object({
  body: z.object({
    status: z.enum(['applied', 'reviewing', 'interviewing', 'accepted', 'rejected'], {
      required_error: 'Trạng thái là bắt buộc',
    }),
  }),
});
