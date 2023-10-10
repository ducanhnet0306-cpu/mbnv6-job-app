import { publicApi } from './api';
import { getCache } from './cache';

export const seoServices = {
  getSeo: q => {
    const url = `/seo/v1/seo/job-listing?${q}`;
    return getCache(url, () => publicApi(url));
  }
};
