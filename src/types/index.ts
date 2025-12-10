// Quiz Types
export interface QuizOption {
  id: string;
  label: string;
  value: string;
  description?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'single' | 'multiple' | 'text';
  options?: QuizOption[];
  required?: boolean;
  placeholder?: string;
  helpText?: string;
}

export interface QuizAnswer {
  questionId: string;
  value: string | string[];
}

export interface QuizData {
  answers: Record<string, string | string[]>;
  completedAt?: Date;
}

// Lead Types
export type LeadStatus =
  | 'PENDING'
  | 'ANALYZING'
  | 'GENERATING_REPORT'
  | 'COMPLETED'
  | 'FAILED';

export interface LeadData {
  id?: string;
  email: string;
  website: string;
  quizAnswers: QuizData;
  status?: LeadStatus;
  createdAt?: Date;
  updatedAt?: Date;
  analyzedAt?: Date;
  completedAt?: Date;
  emailSentAt?: Date;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
}

// Tech Stack Types
export interface Technology {
  name: string;
  category: string;
  description: string;
  website?: string;
  pricing?: {
    free?: boolean;
    starter?: string;
    professional?: string;
    enterprise?: string;
  };
  pros?: string[];
  cons?: string[];
  alternatives?: string[];
  recommendation?: 'must-have' | 'recommended' | 'nice-to-have' | 'optional';
  priority?: number;
}

export interface TechStackCategory {
  name: string;
  description: string;
  technologies: Technology[];
  currentTools?: string[];
  gaps?: string[];
}

export interface TechStackResult {
  categories: TechStackCategory[];
  summary: {
    totalTools: number;
    toolsFound: number;
    gaps: number;
    strengths: string[];
    weaknesses: string[];
  };
  recommendations: {
    immediate: Technology[];
    shortTerm: Technology[];
    longTerm: Technology[];
  };
  estimatedCost?: {
    current?: string;
    recommended?: string;
  };
}

// Report Types
export interface ReportInput {
  leadId: string;
  email: string;
  website: string;
  quizAnswers: QuizData;
  techStack?: TechStackResult;
}

export interface ReportMetadata {
  generatedAt: Date;
  version: string;
  businessStage?: string;
  businessModel?: string;
  revenueGoal?: string;
}

export interface Report {
  id: string;
  leadId: string;
  htmlContent: string;
  metadata: ReportMetadata;
  createdAt: Date;
}

// Interaction Types
export type InteractionType =
  | 'REPORT_VIEWED'
  | 'REPORT_DOWNLOADED'
  | 'EMAIL_OPENED'
  | 'EMAIL_CLICKED'
  | 'CTA_CLICKED';

export interface LeadInteraction {
  id: string;
  leadId: string;
  type: InteractionType;
  data?: Record<string, any>;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
}

export interface SubmitQuizResponse {
  leadId: string;
  status: LeadStatus;
  message: string;
}

export interface ReportResponse {
  report: Report;
  lead: LeadData;
}
