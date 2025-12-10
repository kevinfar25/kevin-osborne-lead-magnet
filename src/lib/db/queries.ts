import prisma from './client';

// Status constants (SQLite doesn't support enums)
export const LeadStatus = {
  PENDING: 'PENDING',
  ANALYZING: 'ANALYZING',
  GENERATING_REPORT: 'GENERATING_REPORT',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
} as const;

export type LeadStatusType = typeof LeadStatus[keyof typeof LeadStatus];

export interface CreateLeadData {
  email: string;
  website: string;
  quizAnswers: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
}

export interface UpdateLeadData {
  techStack?: Record<string, any>;
  report?: string;
  status?: LeadStatusType;
  analyzedAt?: Date;
  completedAt?: Date;
}

export interface Lead {
  id: string;
  email: string;
  website: string;
  quizAnswers: Record<string, any>;
  techStack: Record<string, any> | null;
  report: string | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  analyzedAt: Date | null;
  completedAt: Date | null;
  ipAddress: string | null;
  userAgent: string | null;
  referrer: string | null;
}

/**
 * Create a new lead in the database
 */
export async function createLead(data: CreateLeadData): Promise<Lead> {
  const lead = await prisma.lead.create({
    data: {
      email: data.email,
      website: data.website,
      quizAnswers: JSON.stringify(data.quizAnswers),
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
      referrer: data.referrer,
      status: LeadStatus.PENDING,
    },
  });

  return {
    ...lead,
    quizAnswers: JSON.parse(lead.quizAnswers),
    techStack: lead.techStack ? JSON.parse(lead.techStack) : null,
  };
}

/**
 * Update an existing lead by ID
 */
export async function updateLead(id: string, data: UpdateLeadData): Promise<Lead> {
  const lead = await prisma.lead.update({
    where: { id },
    data: {
      ...(data.techStack !== undefined && { techStack: JSON.stringify(data.techStack) }),
      ...(data.report !== undefined && { report: data.report }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.analyzedAt !== undefined && { analyzedAt: data.analyzedAt }),
      ...(data.completedAt !== undefined && { completedAt: data.completedAt }),
    },
  });

  return {
    ...lead,
    quizAnswers: JSON.parse(lead.quizAnswers),
    techStack: lead.techStack ? JSON.parse(lead.techStack) : null,
  };
}

/**
 * Get a lead by ID
 */
export async function getLead(id: string): Promise<Lead | null> {
  const lead = await prisma.lead.findUnique({
    where: { id },
  });

  if (!lead) return null;

  return {
    ...lead,
    quizAnswers: JSON.parse(lead.quizAnswers),
    techStack: lead.techStack ? JSON.parse(lead.techStack) : null,
  };
}

/**
 * Get a lead by email address
 */
export async function getLeadByEmail(email: string): Promise<Lead | null> {
  const lead = await prisma.lead.findFirst({
    where: { email },
    orderBy: { createdAt: 'desc' },
  });

  if (!lead) return null;

  return {
    ...lead,
    quizAnswers: JSON.parse(lead.quizAnswers),
    techStack: lead.techStack ? JSON.parse(lead.techStack) : null,
  };
}
