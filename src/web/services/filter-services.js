import queryString from 'query-string';
import { publicApi } from './api';
import { getCache } from './cache';
const version = process.env.NEXT_PUBLIC_VERSION;

export const filterServices = {
  getFilterConfig: p => {
    const url = `/job/v1/filters/config`;
    return getCache(url, () => publicApi(url));
  },
  getFilterValues: p => {
    const url = `/listing/v1/jobfilters/values?v=${version}&${queryString.stringify(
      p
    )}`;
    return getCache(url, () => publicApi(url));
  },
  getFilterCandidatesValues: p => {
    const url = `/listing/v1/jobfilters/candidate-values?${queryString.stringify(
      p
    )}`;
    return getCache(url, () => publicApi(url));
  }
};
