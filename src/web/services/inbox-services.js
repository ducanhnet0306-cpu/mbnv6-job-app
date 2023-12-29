import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

export const inboxServices = {
  getPublicInboxes: () => {
    const url = '/mail/v1/inboxes/latest?site_id=3';
    return getCache(url, () => publicApi(url));
  },
  getPrivateInboxes: () => privateApi(`/mail/v1/inboxes/job-latest`),
  deleteInboxesPrivate: id =>
    privateApi(`/mail/v1/inboxes/${id}`, method.delete),
  markReadInboxesPrivate: id =>
    privateApi(`/mail/v1/inboxes/${id}/mark-as-read`, method.put)
};
