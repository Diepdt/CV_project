import { z } from 'zod';

export const scheduleInterviewSchema = z.object({
  body: z.object({
    applicationId: z.string({ required_error: 'ID đơn ứng tuyển là bắt buộc' }),
    interviewerId: z.string({ required_error: 'ID người phỏng vấn là bắt buộc' }),
    scheduledAt: z.string({ required_error: 'Thời gian phỏng vấn là bắt buộc' }),
    locationLink: z.string({ required_error: 'Link / địa điểm họp là bắt buộc' }),
    notes: z.string().optional(),
  }),
});

export const updateInterviewStatusSchema = z.object({
  body: z.object({
    status: z.enum(['pending', 'accepted', 'rescheduled', 'rejected', 'completed']),
    scheduledAt: z.string().optional(),
    locationLink: z.string().optional(),
    notes: z.string().optional(),
  }),
});
