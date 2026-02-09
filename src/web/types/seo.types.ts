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

export interface BannerData {
  id: string | number;
  title: string;
  url: string;
  target_blank?: boolean;
  media_url: string;
  media_tablet_url: string;
  media_mobile_url: string;
}
