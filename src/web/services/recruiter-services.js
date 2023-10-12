import { privateApi, publicApi } from './api';
import { getCache } from './cache';

export const recruiterServices = {
  getRecruiterJobPosting: p => {
    const url = `/job/v1/recruiters/job-posting?limit=${p.limit}`;
    return getCache(url, () => publicApi(url));
  },
  getAvailableView: () => {
    const url = '/job/v1/recruiters/available-quantity';
    return new Promise(resolve => resolve({ success: true, total: 5 }));
    // return getCache(url, () => privateApi(url));
  }
};
