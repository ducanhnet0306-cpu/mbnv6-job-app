import { getCache } from './cache';
import { publicApi } from './api';

export const commonServices = {
  getFooter: () => {
    const url = '/job/v1/common/footer';
    return getCache(url, () => publicApi(url));
  },
  getMenuConfig: () => {
    const url = '/listing/v1/common/config?site_id=3';
    return getCache(url, () => publicApi(url));
  },
  getJobConfig: () => {
    const url = '/job/v1/common/config';
    return getCache(url, () => publicApi(url));
  },
  getCandidateFilter: () => {
    const url = '/job/v1/common/candidate-filter';
    return getCache(url, () => publicApi(url));
  }
};
