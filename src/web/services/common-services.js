import { getCache } from './cache';
import { publicApi } from './api';
import queryString from 'query-string';

export const commonServices = {
  getFooter: () => {
    const url = '/job/v1/common/footer';
    return getCache(url, () => publicApi(url));
  },
  getMenuConfig: () => {
    const url = '/job/v1/common/menu-config';
    return getCache(url, () => publicApi(url));
  },
  getJobConfig: () => {
    const url = '/job/v1/common/config';
    return getCache(url, () => publicApi(url));
  },
  getFilterValues: p => {
    const url = `/job/v1/common/filter-values?${queryString.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  }
};
