import { method, privateApi } from './api';

export const serviceServices = {
  getServiceSetting: p =>
    privateApi(
      `/listing/v1/jobservices/settings/${p.id}?category_id=${p.category_id}&subcategory_id=${p.subcategory_id}`,
      method.get
    ),
  buyService: p => privateApi(`/listing/v1/jobservices/buy`, method.post, p),
  calculateAmount: p =>
    privateApi(`/listing/v1/jobservices/calculate`, method.post, p)
};
