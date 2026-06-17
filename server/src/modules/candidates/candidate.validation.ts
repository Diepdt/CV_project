import { z } from 'zod';

export const updateCandidateSchema = z.object({
  body: z.object({
    fullName: z.string().optional(),
    headline: z.string().optional(),
    location: z.string().optional(),
    phone: z.string().optional(),
    targetRole: z.string().optional(),
    skills: z.array(z.string()).optional(),
    education: z.array(z.object({
      school: z.string(),
      degree: z.string(),
      major: z.string(),
      startYear: z.number(),
      endYear: z.number().optional()
    })).optional(),
    experience: z.array(z.object({
      companyName: z.string(),
      position: z.string(),
      startDate: z.string().or(z.date()),
      endDate: z.string().or(z.date()).optional(),
      description: z.string().optional()
    })).optional(),
    projects: z.array(z.object({
      projectName: z.string(),
      role: z.string(),
      startDate: z.string().or(z.date()),
      endDate: z.string().or(z.date()).optional(),
      description: z.string().optional()
    })).optional()
  }),
});
