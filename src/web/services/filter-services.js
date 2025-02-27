import queryString from 'query-string';
import { publicApi } from './api';
import { getCache } from './cache';

export const filterServices = {
  getFilterConfig: p => {
    const url = `/job/v1/filters/config`;
    return getCache(url, () => publicApi(url));
  },
  getFilterValues: p => {
    const url = `/listing/v1/jobfilters/values?${queryString.stringify(p)}`;
    return getCache(url, () => publicApi(url));
  },
  getFilterCandidatesValues: p => {
    const url = `/listing/v1/jobfilters/candidates-values?${queryString.stringify(
      p
    )}`;
    return getCache(url, () => publicApi(url));
  }
};
