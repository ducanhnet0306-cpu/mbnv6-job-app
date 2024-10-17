import queryString from 'query-string';
import { method, privateApi } from './api';

export const jobServices = {
  checkApplied: p =>
    privateApi(`/job/v1/candidates/check-apply?${queryString.stringify(p)}`),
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
  createOrganization: p =>
    privateApi('/job/v1/recruiters/org-audit', method.post, p),
  getOrganizationByCode: p =>
    privateApi(`/job/v1/organizations/detail?${queryString.stringify(p)}`),
  getOrganization: () => privateApi(`/job/v1/recruiters/org-audit/detail`),
  getOrganizationDetail: p => {
    privateApi(`/job/v1/organizations/detail?${queryString.stringify(p)}`);
  },
  getOrganizations: p =>
    privateApi(`/job/v1/organizations/outstanding?${queryString.stringify(p)}`)
};
