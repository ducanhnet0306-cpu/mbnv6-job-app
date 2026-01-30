type GAEvent = {
  event: string;
  [key: string]: string | number | boolean | null | undefined;
};

export const pushDataLayer = (event: GAEvent) => {
  if (typeof window !== 'undefined') {
    window.dataLayer?.push(event);
  }
};
