
export interface PartItem {
  name: string;
  article: string;
  qty: number;
  unit: string;
  price: number;
  confidence?: number;
}

export enum ProcessingMode {
  INVOICE = 'invoice',
  BLUEPRINT = 'blueprint',
  RECONCILIATION = 'reconciliation'
}

export interface ExtractionResult {
  doc_type: string;
  client: string;
  items: PartItem[];
  total_sum: number;
  verification_notes: string;
  analysis?: {
    risk_level: 'low' | 'medium' | 'high';
    price_variance: string;
    missing_elements: string[];
  };
  metadata: {
    processingTimeMs: number;
    mode: ProcessingMode;
  };
}

export enum AppView {
  LANDING = 'landing',
  DASHBOARD = 'dashboard',
  API_DOCS = 'api-docs',
  MARKETING_STUDIO = 'marketing-studio',
  PRICING = 'pricing'
}

export interface UsageStats {
  used: number;
  limit: number;
  tier: 'Free' | 'Pro' | 'Enterprise';
}

export type SupportCategory = 'bug' | 'billing' | 'feature' | 'security';
