import queryString from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

export const jobseekerServices = {
  getSelf: p =>
    privateApi(`/job/v1/jobseekers/self?${queryString.stringify(p)}`),
  add: p => privateApi('/job/v1/jobseekers', method.post, p),
  edit: p => privateApi('/job/v1/jobseekers/' + p.user_id, method.put, p),
  changeStatus: p =>
    privateApi(`/job/v1/jobseekers/${p.user_id}/status`, method.put, p),
  getJobSeekers: p => {
    const url = `/job/v1/jobseekers?${queryString.stringify(p)}`;
    // return getCache(url, () => privateApi(url));
    return privateApi(url);
  },
  getDetail: p => privateApi(`/job/v1/jobseekers/${p.id}/detail`),
  getPotentialCandidates: () => {
    const url = `/job/v1/jobseekers/potential`;
    return getCache(url, () => publicApi(url));
  },
  uploadAvatar: p =>
    privateApi(`/job/v1/jobseekers/upload-avatar`, method.put, p),
  autoApply: p => privateApi('/job/v1/jobseekers/auto-apply', method.put, p),
  applyJobSuggest: p =>
    privateApi('/job/v1/jobseekers/multi-applyy', method.post, p),
  getJobsMatching: p => privateApi(`/job/v1/jobseekers/${p.id}/jobs-matching`)
};
