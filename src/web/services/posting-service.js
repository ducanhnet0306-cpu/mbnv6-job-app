import { publicApi } from './api';

const version = process.env.NEXT_PUBLIC_VERSION;

export const postingServices = {
  getJobPostings: () => publicApi(`/listing/v1/jobpostings/config?v=${version}`)
};
