import { method, privateApi, publicApi } from './api';
export const postingServices = {
  getJobPostings: () => publicApi(`/listing/v1/jobpostings/config`),
  getPostingStart: () => publicApi(`/listing/v1/postings/start`),
  getConfig: p => publicApi(`/listing/v1/postings/config/${p.id}`),
  postBusiness: p =>
    privateApi(`/identity/v1/user-business/update`, method.put, p)
};
