import { method, privateApi, privateToken, publicApi } from './api';

export const userServices = {
  getFavoriteClassifieds: p =>
    privateApi(`/tracking/v1/favorites?offset=${p.offset}`),
  addFavoriteClassified: p =>
    privateApi('/tracking/v1/favorites', method.post, p),
  deleteFavoriteClassified: p =>
    privateApi(`/tracking/v1/favorites/${p.id}`, method.delete),
  getFavoriteCandidates: p => privateApi(''),
  addFavoriteCandidate: p => privateApi(''),
  deleteFavoriteCandidate: p => privateApi(''),
  checkPhoneExist: p =>
    publicApi(`/identity/v1/users/phone-exist?phone=${p.phone}`),
  addPhone: p => privateApi('/identity/v1/users/phones', method.post, p),
  register: p => publicApi('/identity/v1/users/register', method.post, p),
  getSelf: () => privateApi('/identity/v1/users/self'),
  getUID: () => publicApi('/identity/v1/users/new-guid'),
  resetPassword: p =>
    publicApi('/identity/v1/users/reset-password', method.put, p),
  login: p => publicApi('/identity/v1/users/login', method.post, p),
  loginOtp: p => publicApi('/identity/v1/users/login-otp', method.post, p),
  loginLatest: p =>
    privateToken(`/identity/v1/users/login-latest`, method.post, p, p.token),
  forgotPasswordValid: p =>
    publicApi('/identity/v1/users/forgot-password-valid', method.post, p),
  validToken: () => privateApi('/identity/v1/users/valid-token'),
  getToken: p => publicApi('/identity/v1/users/token', method.post, p),
  logout: () => privateApi('/identity/v1/users/logout', method.post, {}),
  getAccount: () => privateApi('/identity/v1/users/account'),
  checkRegisterKey: p =>
    privateApi(`/identity/v1/recruiter_agent/register?register_key=${p}`),
  chatRoomRequest: p =>
    privateApi(`/identity/v1/users/chat-room-request`, method.post, p),
  getLoginInfo: id =>
    privateApi(`/identity/v1/users/login-info` + (id ? `?user_id=${id}` : '')),
  getUser: id => privateApi(`/identity/v1/users/self?user_id=${id}`),
  updateUsername: p =>
    privateApi(`/identity/v1/users/full-name`, method.put, p),
  emailVerify: p =>
    publicApi(`/identity/v1/user-email/verify/login`, method.post, p),
  emailSend: p => privateApi(`/identity/v1/users/email/send`, method.post, p),
  emailVerifySelf: p =>
    privateApi(`/identity/v1/users/email/verify`, method.put, p),
  changePassword: p =>
    privateApi(`/identity/v1/users/change-password`, method.put, p),
  changePasswordToken: p =>
    privateToken(`/identity/v1/users/change-password`, method.put, p, p.token),
  tokenRequest: () =>
    privateApi('/identity/v1/users/token-request', method.post, {}),
  writeLogsEmail: p =>
    privateApi('/identity/v1/users/user_logs', method.post, p)
};
