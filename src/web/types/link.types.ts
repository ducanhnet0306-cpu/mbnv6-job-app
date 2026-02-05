export interface LinkItem {
  id: number;
  name: string;
  url: string;
  icon_pos?: {
    x: string;
    y: string;
  };
  [key: string]: any;
}

export interface PopularSearch {
  url: string;
  name: string;
}
