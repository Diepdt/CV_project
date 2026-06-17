import { z } from 'zod';

export const createJobSchema = z.object({
  body: z.object({
    companyId: z.string().optional(),
    title: z.string({ required_error: 'Tiêu đề là bắt buộc' }).min(5, 'Tiêu đề tối thiểu 5 ký tự'),
    description: z.string({ required_error: 'Mô tả là bắt buộc' }),
    requiredSkills: z.array(z.string()).default([]),
    preferredSkills: z.array(z.string()).optional(),
    experienceLevel: z.string().optional(),
    location: z.string({ required_error: 'Địa điểm là bắt buộc' }),
    salaryRange: z.object({
      min: z.number().optional(),
      max: z.number().optional(),
      currency: z.string().optional(),
    }).optional(),
    employmentType: z.string().optional(),
    status: z.enum(['draft', 'published', 'closed']).optional(),
  }),
});

export const updateJobSchema = z.object({
  body: z.object({
    title: z.string().min(5, 'Tiêu đề tối thiểu 5 ký tự').optional(),
    description: z.string().optional(),
    requiredSkills: z.array(z.string()).optional(),
    preferredSkills: z.array(z.string()).optional(),
    experienceLevel: z.string().optional(),
    location: z.string().optional(),
    salaryRange: z.object({
      min: z.number().optional(),
      max: z.number().optional(),
      currency: z.string().optional(),
    }).optional(),
    employmentType: z.string().optional(),
    status: z.enum(['draft', 'published', 'closed']).optional(),
    isActive: z.boolean().optional(),
  }),
});
