import { method, privateApi } from './api';
import query from 'query-string';

export const serviceServices = {
  getServiceSetting: p =>
    privateApi(
      `/listing/v1/jobservices/settings/${p.id}?${query.stringify(p)}`,
      method.get
    ),
  buyService: p => privateApi(`/listing/v1/jobservices/buy`, method.post, p),
  calculateAmount: p =>
    privateApi(`/listing/v1/jobservices/calculate`, method.post, p)
};
