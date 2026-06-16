import { z } from 'zod';

export const createJobSchema = z.object({
  body: z.object({
    companyId: z.string().optional(),
    title: z.string({ required_error: 'Tiêu đề là bắt buộc' }).min(5, 'Tiêu đề tối thiểu 5 ký tự'),
    description: z.string({ required_error: 'Mô tả là bắt buộc' }),
    requirements: z.array(z.string()).default([]),
    skillsRequired: z.array(z.string()).default([]),
    location: z.string({ required_error: 'Địa điểm là bắt buộc' }),
    salaryMin: z.number().optional(),
    salaryMax: z.number().optional(),
  }),
});
