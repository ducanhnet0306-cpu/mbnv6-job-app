import { method, privateApi } from './api';

export const jobServices = {
  jobApply: p => privateApi('/job/v1/candidates/apply', method.post, p)
};
