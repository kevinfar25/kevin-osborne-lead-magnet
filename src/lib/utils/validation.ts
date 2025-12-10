import { z } from 'zod';

// Base schema for lead capture (initial form)
export const leadCaptureSchema = z.object({
  email: z.string().email('Invalid email address'),
  website: z.string().url('Invalid website URL'),
});

// Full schema for lead submission (with quiz answers)
export const leadSubmissionSchema = z.object({
  email: z.string().email('Invalid email address'),
  website: z.string().url('Invalid website URL'),
  quizAnswers: z.record(z.unknown()),
});

// Type exports
export type LeadCaptureInput = z.infer<typeof leadCaptureSchema>;
export type LeadSubmissionInput = z.infer<typeof leadSubmissionSchema>;
