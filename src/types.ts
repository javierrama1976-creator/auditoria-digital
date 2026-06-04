export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  extendedIntro: string;
  benefits: string[];
  iconName: string; // Lucide icon identifier
}

export interface WorkStep {
  number: number;
  title: string;
  description: string;
  detail: string;
}

export interface TargetAudience {
  id: string;
  title: string;
  description: string;
  keyStrategy: string;
  iconName: string;
}

export interface AuditSubmission {
  clientName: string;
  businessType: string;
  instagramOrWeb: string;
  mainProblem: string;
}
