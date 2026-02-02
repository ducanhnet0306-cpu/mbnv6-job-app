// module global
export {};

interface DataLayerEvent {
  event: string;
  [key: string]: any;
}

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}
