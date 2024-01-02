import queryString from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

export const inboxServices = {
  getLatestPublicInboxes: () => {
    const url = '/mail/v1/inboxes/latest?site_id=3';
    return getCache(url, () => publicApi(url));
  },
  getLatestPrivateInboxes: () => privateApi(`/mail/v1/inboxes/job-latest`),
  getCommonInboxes: p =>
    privateApi(`/mail/v1/inboxes/job-common?${queryString.stringify(p)}`),
  getCandidateInboxes: p =>
    privateApi(`/mail/v1/inboxes/job-candidate?${queryString.stringify(p)}`),
  deleteInbox: id => privateApi(`/mail/v1/inboxes/${id}`, method.delete),
  markInboxAsRead: id =>
    privateApi(`/mail/v1/inboxes/${id}/mark-as-read`, method.put)
};
