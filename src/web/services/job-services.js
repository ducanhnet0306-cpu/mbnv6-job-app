import queryString from 'query-string';
import { method, privateApi, publicApi } from './api';

export const jobServices = {
  getJobseeker: p => {
    const url = `/job/v1/jobseekers/self?${queryString.stringify(p)}`;
    return publicApi(url);
  },
  jobApply: p => privateApi('/job/v1/candidates/apply', method.post, p)
};
