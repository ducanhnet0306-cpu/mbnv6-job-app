import { publicApi } from './api';
import { getCache } from './cache';

export const recruiterServices = {
  getRecruiterJobPosting: p => {
    const url = `/job/v1/recruiters/job-posting?limit=${p.limit}`;
    return getCache(url, () => publicApi(url));
  }
};
