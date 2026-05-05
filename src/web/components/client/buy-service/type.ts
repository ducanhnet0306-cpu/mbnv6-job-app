export interface ServiceItem {
  service_id: number;
  service_type?: number;
  service_code?: string;
  name?: string;
  description?: string;

  unit_amount: number;
  amount_value: number;
  discount_amount: number;
  display_amount?: string;

  amount?: string;
  quantity?: number;
  discount?: number;

  has_free?: boolean;
  [key: string]: any;
}

export interface Coupon {
  id?: number;
  code?: string;
  amount?: number;
  is_percent?: boolean;
  limit_max_amount?: number;
  is_disabled?: boolean;
}

export interface Cart {
  amount: number;
  discount_amount: number;
  coupon_amount: number;
  total_amount: number;
  coupon: Coupon | null;
  items: ServiceItem[];
}

export interface ActiveService {
  service_id: number;
  quantity: number;
  name: string;
  expired_display: string;
  is_active: boolean;
}

export interface Classified {
  id?: number;
  user_id?: number;
  user_type_id?: number;
  is_second_free?: boolean;
  is_expired?: boolean;
  is_staff?: boolean;
  mac?: string;
  title?: string;
  recent_service?: number;
  datas?: ActiveService[];
}

export interface ServiceSettings {
  premiums: ServiceItem[];
  addons: ServiceItem[];
  standards: ServiceItem[];
}

export interface CategoryConfig {
  [key: string]: any;
}

export interface BuyServiceClientProps {}
