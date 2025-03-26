import { method, privateApi, publicApi } from './api';

const version = process.env.NEXT_PUBLIC_VERSION;

export const postingServices = {
  getJobPostings: () =>
    publicApi(`/listing/v1/jobpostings/config?v=${version}`),
  getPostingStart: () => publicApi(`/listing/v1/postings/start`),
  getConfig: p => publicApi(`/listing/v1/postings/config/${p.id}`),
  postBusiness: p =>
    privateApi(`/identity/v1/user-business/update`, method.put, p)
};
