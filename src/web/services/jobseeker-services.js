import queryString from 'query-string';
import { method, privateApi } from './api';

// const self = {
//   user_id: 1015,
//   user_uid: '69b043b9-411a-47b8-81d8-b04858b4b575',
//   phone: '0346588904',
//   full_name: 'Nguyễn Văn Nam',
//   email: 'abc@gmail.com',
//   gender: 523,
//   birth_year: 2006,
//   age: 17,
//   city_id: 0,
//   district_id: 0,
//   address: 'ddd',
//   experience: 601,
//   education: 511,
//   school: 0,
//   min_salary: 0,
//   max_salary: 0,
//   salary_type: 0,
//   contract_type: 0,
//   locations: [],
//   job_types: [184],
//   about: 'desc',
//   classified_id: 0,
//   is_ready: true,
//   updated: new Date(),
//   min_salary: 10000000,
//   max_salary: 19960000,
//   benefits: 'benefits',
//   skills: 'skills'
// };

export const jobseekerServices = {
  getSelf: p => {
    // return new Promise(resolve => resolve({ success: true, data: self }));
    return privateApi(`/job/v1/jobseekers/self?${queryString.stringify(p)}`);
  },
  add: p => privateApi('/job/v1/jobseekers', method.post, p),
  edit: p => {
    // return new Promise(resolve =>
    //   resolve({ success: true, data: { message: 'edit sucess' } })
    // );
    return privateApi('/job/v1/jobseekers/' + p.user_id, method.put, p);
  },
  changeStatus: p =>
    privateApi(`/job/v1/jobseekers/${p.user_id}/status`, method.put, p)
};
