import queryString from 'query-string';
import { method, privateApi } from './api';

export const jobseekerServices = {
  getSelf: p => {
    // return new Promise(resolve => resolve({ success: true, data: null }));
    return privateApi(`/job/v1/jobseekers/self?${queryString.stringify(p)}`);
  },
  add: p => privateApi('https://localhost:44331/v1/jobseekers', method.post, p),
  edit: p => {
    // return new Promise(resolve =>
    //   resolve({ success: true, data: { message: 'edit sucess' } })
    // );
    return privateApi('/job/v1/jobseekers/' + p.user_id, method.put, p);
  },
  changeStatus: p =>
    privateApi(`/job/v1/jobseekers/${p.user_id}/status`, method.put, p)
};
