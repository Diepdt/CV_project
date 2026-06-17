import { z } from 'zod';

export const createCompanySchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Tên công ty là bắt buộc',
    }).min(2, 'Tên công ty tối thiểu 2 ký tự'),
    logo: z.string().url('Đường dẫn logo không hợp lệ').optional(),
    website: z.string().url('Đường dẫn website không hợp lệ').or(z.string().length(0)).optional(),
    description: z.string().optional(),
    industry: z.string().optional(),
    location: z.string().optional(),
    scale: z.string().optional(),
  }),
});

export const updateCompanySchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Tên công ty tối thiểu 2 ký tự').optional(),
    logo: z.string().url('Đường dẫn logo không hợp lệ').optional(),
    website: z.string().url('Đường dẫn website không hợp lệ').or(z.string().length(0)).optional(),
    description: z.string().optional(),
    industry: z.string().optional(),
    location: z.string().optional(),
    scale: z.string().optional(),
  }),
});
