import queryString from 'query-string';
import { method, privateApi } from './api';

const data = {
  classified_id: 2095,
  descriptions:
    'Tin đăng sẽ tự động được đẩy lên vị trí đầu tiên của trang trong các khung giờ có lượt truy cập cao nhất ',
  max_up_days: 5,
  service_end: '2024-03-16T10:25:13.389369+07:00',
  service_id: 16,
  service_prices: [
    {
      amount: 30000,
      created: '2023-05-16T14:36:35.424018+07:00',
      discount: 0,
      discount_fixed: 0,
      enabled: true,
      end_date: '9999-05-16T07:00:00+07:00',
      final_amount: 30000,
      id: 73,
      plus: 0,
      plus_fixed: 0,
      quantity_from: 1,
      quantity_to: 9999,
      service_id: 1016,
      start_date: '2023-05-16T07:00:00+07:00',
      unit: 1,
      unit_price: 30000,
      updated: '2023-05-16T14:36:35.424018+07:00'
    }
  ],
  up_service_id: 1016,
  up_counts: [1, 2, 3],
  up_options: [
    { id: 10, start: 9, end: 10 },
    { id: 15, start: 14, end: 15 },
    { id: 21, start: 20, end: 21 }
  ]
};

export const manageServices = {
  getClassifiedFilters: () =>
    privateApi('/listing/v1/classifieds/my-classified-filters'),
  getClassifiedStatistic: p =>
    privateApi(
      `/listing/v1/classifieds/my-classifieds-statistic?${queryString.stringify(
        p
      )}`
    ),
  getClassifieds: p =>
    privateApi(
      `/listing/v1/classifieds/my-classifieds?${queryString.stringify(p)}`
    ),
  getClassifiedsTracking: p =>
    privateApi(
      `/listing/v1/classifieds/my-classifieds/tracking`,
      method.post,
      p
    ),
  hideClassified: id =>
    privateApi(`/listing/v1/classifieds/${id}/hide`, method.put),
  showClassified: id =>
    privateApi(`/listing/v1/classifieds/${id}/show`, method.put),
  getTotalApplied: p =>
    privateApi(`/job/v1/classifieds/tracking`, method.post, p),
  getStatusByClassifiedId: id =>
    privateApi(`/job/v1/classifieds/${id}/tracking`),
  pushClassified: p =>
    privateApi(`/listing/v1/classifieds/${p.id}/up-now`, method.post, p),
  buyService: p => privateApi(`/listing/v1/services/buy`, method.post, p),
  getHistoryPush: p => privateApi(`/listing/v1/classifieds/${p.id}/up-history`),
  getOptionPush: p => {
    privateApi(
      `/listing/v1/classifieds/${p.id}/job-up-setting`,
      method.post,
      p
    );
    return new Promise(resolve => resolve({ success: true, data: data }));
  }
};
