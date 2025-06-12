import queryString from 'query-string';
import { method, privateApi } from './api';

export const recruiterServices = {
  getAvailableQuantity: () =>
    privateApi('/job/v1/recruiters/available-quantity'),
  unlockCandidate: p =>
    privateApi('/job/v1/recruiters/view-jobseeker', method.post, p),
  //Check email hợp lệ
  emailValid: p =>
    privateApi(
      `/job/v1/recruiters/org-email-valid?${queryString.stringify(p)}`
    ),
  reSendEmail: p =>
    privateApi(`/job/v1/recruiters/verify-email/send`, method.post, p),
  emailVerify: p =>
    privateApi(`/identity/v1/recruiters/email-verify/login`, method.post, p),
  //Xác minh doanh nghiệp

  unlinkOrganization: () =>
    privateApi('/job/v1/recruiters/org-unlink', method.put),
  restoreOrganization: p =>
    privateApi(`/job/v1/recruiters/org-restore`, method.put, p),
  createOrganization: p =>
    privateApi('/job/v1/recruiters/org-audit-infor', method.post, p)
};
