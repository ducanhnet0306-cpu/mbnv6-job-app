export interface MenuConfig {
  [key: string]: any;
}

interface Footer {
  [key: string]: any;
}

interface CategoryConfig {
  [key: string]: any;
}

export interface CitiesConfig {
  [key: string]: any;
}

export interface CommonConfig {
  config?: MenuConfig;
  footer?: Footer;
  categoryConfig?: CategoryConfig;
  citiesConfig?: CitiesConfig;
}
export interface CommonConfigData {
  config: MenuConfig;
  footer: Footer;
  categories: CategoryConfig;
  cities: CitiesConfig;
}

export interface BackgroundConfig {
  hasBackground: boolean;
  bgDesktop: string | null;
  bgMobile: string | null;
}

export interface JobConfig {
  code: string;
  id: number;
  name: string;
}
