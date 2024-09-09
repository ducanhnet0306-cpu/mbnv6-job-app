import { method, privateApi } from './api';

export const couponServices = {
  getMyCoupons: p => {
    const url = '/wallet/v1/coupons/my-coupons';
    return privateApi(url, method.post, p);
  }
};
