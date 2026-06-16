import { z } from 'zod';

export const updateUserSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Tên phải chứa ít nhất 2 ký tự').max(50, 'Tên không quá 50 ký tự').optional(),
    email: z.string().email('Email không đúng định dạng').optional(),
    isActive: z.boolean().optional(),
  }),
});

export const updatePasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(6, 'Mật khẩu hiện tại tối thiểu 6 ký tự'),
    newPassword: z.string().min(6, 'Mật khẩu mới tối thiểu 6 ký tự'),
  }),
});
