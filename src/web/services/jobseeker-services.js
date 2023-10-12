import queryString from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

const data = {
  total: 13,
  items: [
    {
      age: 20,
      birth_year: 2003,
      changed_at: '2023-07-14T10:50:00.095299+07:00',
      city_id: 0,
      full_name: 'Ninh',
      is_satisfied: true,
      job_types: [11, 12, 13, 14, 15],
      locations: [],
      user_id: 14857
    },
    {
      age: 20,
      birth_year: 2004,
      changed_at: '2023-07-14T10:50:00.095299+07:00',
      city_id: 0,
      full_name: 'Ninh2',
      is_satisfied: true,
      job_types: [11, 12, 13, 14, 15],
      locations: [],
      user_id: 14858
    },
    {
      age: 20,
      birth_year: 2005,
      changed_at: '2023-07-14T10:50:00.095299+07:00',
      city_id: 0,
      full_name: 'Ninh3',
      is_satisfied: true,
      job_types: [11, 12, 13, 14, 15],
      locations: [],
      user_id: 14859
    },
    {
      age: 20,
      birth_year: 2006,
      changed_at: '2023-07-14T10:50:00.095299+07:00',
      city_id: 0,
      full_name: 'Ninh4',
      is_satisfied: true,
      job_types: [11, 12, 13, 14, 15],
      locations: [],
      user_id: 14860
    }
  ]
};

export const jobseekerServices = {
  getSelf: p =>
    privateApi(`/job/v1/jobseekers/self?${queryString.stringify(p)}`),
  add: p => privateApi('/job/v1/jobseekers', method.post, p),
  edit: p => privateApi('/job/v1/jobseekers/' + p.user_id, method.put, p),
  changeStatus: p =>
    privateApi(`/job/v1/jobseekers/${p.user_id}/status`, method.put, p),
  getUnread: () => privateApi('/job/v1/candidates/recruiter-unread'),
  getJobSeekers: p => {
    const url = `/job/v1/jobseekers?${queryString.stringify(p)}`;
    return new Promise(resolve => resolve({ success: true, data: data }));
    // return getCache(url, () => publicApi(url));
  }
};
