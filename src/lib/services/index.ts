/**
 * Service Clients Export
 * Central export for all service client modules
 */

// Wappalyzer service
export {
  analyzeWebsite,
  transformTechStack,
  type Technology,
  type CategorizedTechStack,
  type AnalyzeWebsiteResult,
  type WappalyzerResponse,
} from './wappalyzer';

// AI service
export {
  generateReport,
  type QuizAnswers,
  type GenerateReportInput,
  type GenerateReportResult,
} from './ai';
