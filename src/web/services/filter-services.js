import queryString from 'query-string';
import { publicApi } from './api';
import { getCache } from './cache';

export const filterServices = {
  getFilterConfig: p => publicApi(`/job/v1/filters/config`),
  getFilterValues: p => {
    const url = `/job/v1/common/filter-values?${queryString.stringify(p)}`;
    console.log('url :>> ', url);
    return getCache(url, () => publicApi(url));
  }
};
