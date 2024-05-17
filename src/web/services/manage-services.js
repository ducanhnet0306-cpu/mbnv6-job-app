import queryString from 'query-string';
import { method, privateApi } from './api';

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
      `/listing/v1/classifieds/my-classifieds/job-tracking`,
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
    privateApi(`/listing/v1/classifieds/${p.id}/job-up-now`, method.post, p),
  buyService: p =>
    privateApi(`/listing/v1/services/buy-job-up`, method.post, p),
  getHistoryPush: p =>
    privateApi(`/listing/v1/classifieds/${p.id}/job-up-history`),
  getJobUpSetting: p =>
    privateApi(
      `/listing/v1/classifieds/${p.id}/job-up-settings`,
      method.post,
      p
    ),
  getServiceHistory: p =>
    privateApi(`/listing/v1/classifieds/${p.id}/service-history`)
};
