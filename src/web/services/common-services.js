import { getCache } from './cache';
import { publicApi } from './api';
import query from 'query-string';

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
    const url = `/job/v1/common/filter-values?${query.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  }
};
