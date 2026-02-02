export interface SEOData {
  title?: string;
  description?: string;
  keyword?: string;
  canonical?: string;
  [key: string]: any;
}

export interface Breadcrumb {
  name: string;
  url: string;
  [key: string]: any;
}

export interface QuickLink {
  id: number;
  name: string;
  url: string;
  [key: string]: any;
}
