import queryString from 'query-string';
import { method, privateApi, publicApi } from './api';
import { stringify } from 'querystring';

export const jobServices = {
  checkRead: p =>
    privateApi(
      `/job/v1/candidates/check-recruiter-read?${queryString.stringify(p)}`
    ),
  jobApply: p => privateApi('/job/v1/candidates/apply', method.post, p),
  getUnread: () => privateApi('/job/v1/candidates/recruiter-unread'),
  getCandidateFilter: () =>
    privateApi('/job/v1/candidates/recruiter-apply/filter'),
  getAppliedCandidates: p =>
    privateApi(
      `/job/v1/candidates/recruiter-apply?${queryString.stringify(p)}`
    ),
  getCandidateDetail: p => privateApi(`/job/v1/candidates/${p.id}`),
  updateStatus: p =>
    privateApi(`/job/v1/candidates/${p.id}/status`, method.put, p),
  updateRead: p => privateApi(`/job/v1/candidates/${p.id}/read`, method.put, p),
  getJobServices: () => privateApi('/listing/v1/service-prices/job'),
  buyJob: p => privateApi('/listing/v1/services/buy-job', method.post, p),
  getListSuggestCV: p =>
    privateApi(`/job/v1/classifieds/suitable?${stringify(p)}`),
  getHotline: p => publicApi(`/identity/v1/otps/hotline?phone=${p.phone}`)
};
