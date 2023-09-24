import { method, publicApi } from './api';

export const otpServices = {
  send: p => {
    // return new Promise((resolve, reject) => {
    //   resolve({ success: true, data: { message: 'succes' } });
    // });
    return publicApi('/identity/v1/otps/send', method.post, p);
  },
  verify: p => {
    // return new Promise(resolve => {
    //   resolve({
    //     success: true,
    //     data: { otp_verify: 'otp_verify' }
    //   });
    // });
    return publicApi('/identity/v1/otps/verify', method.post, p);
  }
};
