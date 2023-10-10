import { publicApi, getQueryString } from './api';
import { getCache } from './cache';

export const seoServices = {
  getSeo: p => {
    const url = '/seo/v1/job-listing?' + getQueryString(p);
    return getCache(url, () => publicApi(url));
  }
};
