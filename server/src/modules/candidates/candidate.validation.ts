import { z } from 'zod';

export const updateCandidateSchema = z.object({
  body: z.object({
    phone: z.string().optional(),
    targetPosition: z.string().optional(),
    skills: z.array(z.string()).optional(),
  }),
});
