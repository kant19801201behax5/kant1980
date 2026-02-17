
export interface PartItem {
  name: string;
  article: string;
  qty: number;
  unit: string;
  price: number;
}

export interface ExtractionResult {
  doc_type: string;
  client: string;
  items: PartItem[];
  total_sum: number;
  verification_notes: string;
  metadata: {
    processingTimeMs: number;
  };
}

export enum AppView {
  LANDING = 'landing',
  DASHBOARD = 'dashboard',
  API_DOCS = 'api-docs'
}
