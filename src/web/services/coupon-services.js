import { method, privateApi } from './api';
import query from 'query-string';

export const couponServices = {
  getMyCoupons: p => {
    const url = `/wallet/v1/coupons/my-coupons${
      p?.params ? `?${query.stringify(p.params)}` : ''
    }`;
    return privateApi(url, method.post, p);
  }
};
