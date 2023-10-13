import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

const candidate = {
  user_id: 0,
  user_uid: 'c2d29867-3d0b-d497-9191-18a9d8ee7830',
  phone: '0987456322',
  full_name: 'User Test',
  email: 'user@gmail.com',
  avatar:
    'https://dfstudio-d420.kxcdn.com/wordpress/wp-content/uploads/2019/06/digital_camera_photo-980x653.jpg',
  gender: 524,
  birth_day: '1997-01-01',
  birth_year: 2000,
  city_id: 0,
  district_id: 0,
  address: 'HCM',
  locations: [30, 1, 266],
  job_types: [11, 183, 182],
  experience: 602,
  education: 0,
  school: 0,
  min_salary: 10000,
  max_salary: 9900000,
  salary_type: 0,
  contract_type: 500,
  publish: true,
  published_at: '2023-06-26T16:06:45.983127+07:00',
  is_satisfied: false,
  is_blocked: false,
  is_changed: true,
  changed_at: '2023-06-26T16:06:45.983127+07:00',
  approved_id: 0,
  created: '2023-06-26T16:06:45.983127+07:00',
  updated: '2023-06-26T16:06:45.983127+07:00',
  age: 23,
  score: 9,
  old_position: 0,
  is_ready: false,
  is_paid: true,
  has_experience: true,
  old_job_description: 'old_job_description',
  benefits: 'benefits',
  skills: 'skills'
};

export const recruiterServices = {
  getRecruiterJobPosting: p => {
    const url = `/job/v1/recruiters/job-posting?limit=${p.limit}`;
    return getCache(url, () => publicApi(url));
  },
  getAvailableQuantity: () =>
    new Promise(r => r({ success: true, data: { total: 0 } })), // privateApi('/job/v1/recruiters/available-quantity'),
  viewCandidate: p => new Promise(r => r({ success: true, data: candidate }))
  //privateApi('/job/v1/recruiters/view-jobseeker', method.post, p)
};
