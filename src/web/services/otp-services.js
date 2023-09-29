import { method, publicApi } from './api';

export const otpServices = {
  send: p => publicApi('/identity/v1/otps/send', method.post, p),
  verify: p => publicApi('/identity/v1/otps/verify', method.post, p)
};
