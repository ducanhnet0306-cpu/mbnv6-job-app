import queryString from 'query-string';
import { method, privateApi } from './api';

const prices = [
  {
    id: 65,
    service_id: 7001,
    amount: 20000.0,
    unit: 1.0,
    plus: 0.0,
    plus_fixed: 0.0,
    discount: 0,
    discount_fixed: 0.0,
    quantity_from: 5,
    quantity_to: 9,
    start_date: '2023-10-03T00:00:00+07:00',
    end_date: '9999-10-04T23:59:59+07:00',
    enabled: true,
    created_by: '3082',
    updated_by: '3082',
    created: '2023-10-04T12:08:47.839331+07:00',
    updated: '2023-10-04T14:25:10.762825+07:00',
    unit_price: 20000.0,
    final_amount: 20000.0
  },
  {
    id: 66,
    service_id: 7001,
    amount: 20000.0,
    unit: 1.0,
    plus: 0.0,
    plus_fixed: 0.0,
    discount: 50,
    discount_fixed: 0.0,
    quantity_from: 10,
    quantity_to: 29,
    start_date: '2023-10-03T00:00:00+07:00',
    end_date: '9999-10-04T23:59:59+07:00',
    enabled: true,
    created_by: '3082',
    updated_by: '3082',
    created: '2023-10-04T14:04:09.354276+07:00',
    updated: '2023-10-04T14:25:26.022315+07:00',
    unit_price: 20000.0,
    final_amount: 10000.0
  },
  {
    id: 67,
    service_id: 7001,
    amount: 20000.0,
    unit: 1.0,
    plus: 0.0,
    plus_fixed: 0.0,
    discount: 60,
    discount_fixed: 0.0,
    quantity_from: 30,
    quantity_to: 49,
    start_date: '2023-10-03T00:00:00+07:00',
    end_date: '9999-10-04T23:59:59+07:00',
    enabled: true,
    created_by: '3082',
    updated_by: '3082',
    created: '2023-10-04T14:04:30.899021+07:00',
    updated: '2023-10-04T14:26:27.550817+07:00',
    unit_price: 20000.0,
    final_amount: 8000.0
  },
  {
    id: 68,
    service_id: 7001,
    amount: 20000.0,
    unit: 1.0,
    plus: 0.0,
    plus_fixed: 0.0,
    discount: 70,
    discount_fixed: 0.0,
    quantity_from: 50,
    quantity_to: 9999,
    start_date: '2023-10-03T00:00:00+07:00',
    end_date: '9999-10-04T23:59:59+07:00',
    enabled: true,
    created_by: '3082',
    updated_by: '3082',
    created: '2023-10-04T14:26:43.473421+07:00',
    updated: '2023-10-04T14:30:50.897541+07:00',
    unit_price: 20000.0,
    final_amount: 6000.0
  }
];

const buyJob = {
  id: 123,
  code: 'string',
  classified_id: 0,
  quantity: 0,
  amount: 0,
  discount_amount: 0,
  coupon_amount: 0,
  is_paid: false,
  service_id: 0,
  service_code: 'string',
  service_name: 'string',
  description: 'string',
  user_id: 0,
  agent_id: 0,
  mac: 'string'
};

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
    privateApi(`/identity/v1/recruiter_agent/register?register_key=${p}`),
  getJobServices: () => new Promise(r => r({ success: true, data: prices })), // privateApi('/listing/v1/service-prices/job'),
  buyJob: p => delay(1000, { success: true, data: buyJob })
  //privateApi('/listing/v1/services/buy-job', method.post, p)
};

function delay(t, val) {
  return new Promise(resolve => setTimeout(resolve, t, val));
}
