import { z } from 'zod';

export const updateRecruiterSchema = z.object({
  body: z.object({
    phone: z.string().optional(),
    companyId: z.string().optional(),
    jobTitle: z.string().optional(),
  }),
});
