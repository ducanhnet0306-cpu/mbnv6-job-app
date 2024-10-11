import queryString from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

export const recruiterServices = {
  getRecruiterJobPosting: p => {
    const url = `/job/v1/recruiters/job-posting?limit=${p.limit}`;
    return getCache(url, () => publicApi(url));
  },
  getAvailableQuantity: () =>
    privateApi('/job/v1/recruiters/available-quantity'),
  unlockCandidate: p =>
    privateApi('/job/v1/recruiters/view-jobseeker', method.post, p),
  emailValid: p =>
    privateApi(`/job/v1/recruiters/email-valid?${queryString.stringify(p)}`),
  emailVerify: p =>
    privateApi(`identity/v1/recruiters/email-verify/login`, method.post, p)
};
