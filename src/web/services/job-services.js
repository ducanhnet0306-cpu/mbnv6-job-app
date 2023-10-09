import queryString from 'query-string';
import { method, privateApi } from './api';

export const jobServices = {
  jobApply: p => privateApi('/job/v1/candidates/apply', method.post, p),
  getUnread: () => privateApi('/job/v1/candidates/recruiter-unread'),
  getCandidateFilter: () =>
    privateApi('/job/v1/candidates/recruiter-apply/filter'),
  getListRecruit: p =>
    privateApi(
      `/job/v1/candidates/recruiter-apply?offset=${
        p.offset
      }&limit=10&recruiter_id=${p.id}${
        p.params ? `&${queryString.stringify(p.params)}` : ''
      }`
    ),
  getDetailRecruit: p => privateApi(`/job/v1/candidates/${p}`),
  updateStatus: p =>
    privateApi(`/job/v1/candidates/${p.id}/status`, method.put, p),
  updateRead: p => privateApi(`/job/v1/candidates/${p.id}/read`, method.put, p),
  checkRegisterKey: p =>
    privateApi(`/identity/v1/recruiter_agent/register?register_key=${p}`)
};
