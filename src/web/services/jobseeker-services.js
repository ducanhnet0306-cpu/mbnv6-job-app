import queryString from 'query-string';
import { method, privateApi } from './api';

export const jobseekerServices = {
  getSelf: p =>
    privateApi(`/job/v1/jobseekers/self?${queryString.stringify(p)}`),
  add: p => privateApi('/job/v1/jobseekers', method.post, p),
  edit: p => privateApi('/job/v1/jobseekers/' + p.user_id, method.put, p),
  changeStatus: p =>
    privateApi(`/job/v1/jobseekers/${p.user_id}/status`, method.put, p),
  getUnread: () => privateApi('/job/v1/candidates/recruiter-unread')
};
