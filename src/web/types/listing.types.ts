import { CommonConfig, JobConfig } from './config.types';
import { Breadcrumb, QuickLink, SEOData } from './seo.types';

export interface Filters {
  [key: string]: any;
}

export interface Link {
  id: number;
  name: string;
  url: string;
  [key: string]: any;
}

export interface FilterValues {
  url?: string;
  query?: string;
  filters?: Filters;
  links?: Link[];
  breadcrumbs?: Breadcrumb[];
  tags?: Link[];
  key_query?: string;
  tag_id?: string;
  q?: string;
  redirect?: number;
}

export interface ClassifiedItem {
  id: number;
  user_id: number;
  title: string;
  [key: string]: any;
  price_display?: string;
}
interface Organization {
  id: string | number;
  name: string;
  logo?: string;
  slug?: string;
  [key: string]: any;
}
export interface ClassifiedList {
  total: number;
  items?: ClassifiedItem[];
  similars?: ClassifiedItem[];
}

export interface SpecialList {
  total: number;
  items: ClassifiedItem[];
}

export interface Config {
  job_types: JobConfig;
  [key: number | string]: {
    name: string;
    [key: string]: any;
  };
}

export interface User {
  id: number;
  email?: string;
  [key: string]: any;
}

export interface Jobseeker {
  id: number;
  [key: string]: any;
}

export interface ListingBaseProps extends CommonConfig {
  id?: string | number;
  filterValues: FilterValues;
  classified?: ClassifiedList;
  quicklink?: QuickLink[];
  specials?: SpecialList;
  seo?: SEOData;
  filterConfig?: Config;
  jobConfig?: Config;
  isHideTopAds?: boolean;
  notfound?: boolean;
}

export interface ListingTagItem {
  id: number | string;
  name: string;
  url: string;
}

export interface ListingTagProps {
  items?: ListingTagItem[];
  hasBackground?: boolean;
}

export interface SearchParams {
  page?: string;
  job_sort?: string;
  [key: string]: string | string[] | undefined;
}
