import { getCache } from './cache';
import { publicApi } from './api';

export const commonServices = {
  getFooter: () => {
    const url = '/job/v1/common/footer?v=20250228';
    return getCache(url, () => publicApi(url));
  },
  getMenuConfig: () => {
    const url = '/listing/v1/common/config?v=20250228&site_id=3';
    return getCache(url, () => publicApi(url));
  },
  getJobConfig: () => {
    const url = '/job/v1/common/config?v=20250228';
    return getCache(url, () => publicApi(url));
  },
  getCandidateFilter: () => {
    const url = '/job/v1/common/candidate-filter?v=20250228';
    return getCache(url, () => publicApi(url));
  }
};
