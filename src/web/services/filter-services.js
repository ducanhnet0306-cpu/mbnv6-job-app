import queryString from 'query-string';
import { publicApi } from './api';
import { getCache } from './cache';

export const filterServices = {
  getFilterConfig: p => publicApi(`/job/v1/filters/config`),
  getFilterValues: p => {
    // const url = `/listing/v1/jobfilters/values?${queryString.stringify(p)}`;
    const url = `/listing/v1/filters/values?${queryString.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  }
};
