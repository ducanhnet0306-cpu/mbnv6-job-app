import { publicApi } from './api';
import { getCache } from './cache';

export const seoServices = {
  getSeo: () => {
    const url = `/job/v1/seo/listing`;
    return getCache(url, () => publicApi(url));
  }
};
