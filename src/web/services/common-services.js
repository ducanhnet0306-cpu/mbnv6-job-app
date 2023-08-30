import { getCache } from './cache';
import { publicApi } from './api';
import { convertObjectToParam } from '@/utils/common';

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
    const qs = convertObjectToParam(p);
    const url = `/job/v1/common/filter-values?${qs}`;
    return getCache(url, () => publicApi(url));
  }
};
