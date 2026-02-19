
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

export interface UsageStats {
  used: number;
  limit: number;
  tier: 'Free' | 'Pro' | 'Enterprise';
}

export interface ExtractionResult {
  id: string;
  doc_type: string;
  client: string;
  items: PartItem[];
  total_sum: number;
  date: string;
  verification_notes: string;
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
  PRICING = 'pricing',
  PROFILE = 'profile',
  ADMIN_PANEL = 'admin-panel'
}

export interface SystemHealth {
  cpuUsage: number;
  ramUsage: number;
  apiLatency: number;
  activeUsers: number;
  totalRevenue: number;
  blacklistedIPs: string[];
}

export type PaymentStatus = 'idle' | 'pending_verification' | 'verified' | 'rejected';

export interface Subscription {
  tier: 'Free' | 'Pro' | 'Enterprise';
  status: 'active' | 'past_due' | 'canceled' | 'banned';
  paymentStatus: PaymentStatus;
  billingCycle: 'monthly' | 'yearly';
  nextPaymentDate: string;
  autoRenew: boolean;
  invoiceNumber?: string;
  requestedTier?: 'Pro' | 'Enterprise';
}

export interface UserProfile {
  id: string;
  email: string;
  company: string;
  subscription: Subscription;
  history: ExtractionResult[];
  creditsUsed: number;
  creditsLimit: number;
}

export type ExportFormat = 'PDF' | 'EXCEL' | 'CSV' | '1C_XML' | 'JSON';
