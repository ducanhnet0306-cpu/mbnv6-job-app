import { method, privateApi } from './api';

export const serviceServices = {
  buyService: p => privateApi(`/listing/v1/services/buy-job`, method.post, p)
};
