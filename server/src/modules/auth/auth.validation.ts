import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Tên người dùng là bắt buộc',
    }).min(2, 'Tên phải chứa ít nhất 2 ký tự').max(50, 'Tên không quá 50 ký tự'),
    email: z.string({
      required_error: 'Email là bắt buộc',
    }).email('Email không đúng định dạng'),
    password: z.string({
      required_error: 'Mật khẩu là bắt buộc',
    }).min(6, 'Mật khẩu phải chứa ít nhất 6 ký tự'),
    role: z.enum(['candidate', 'recruiter', 'admin']).default('candidate'),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string({
      required_error: 'Email là bắt buộc',
    }).email('Email không đúng định dạng'),
    password: z.string({
      required_error: 'Mật khẩu là bắt buộc',
    }),
  }),
});
