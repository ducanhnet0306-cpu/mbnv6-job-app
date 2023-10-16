import { method, privateApi } from './api';

export const inboxServices = {
  getInboxesPrivate: p =>
    privateApi(
      `/mail/v1/inboxes/${p.id}/latest?site_id=3&limit=${p.limit}&offset=${p.offset}`
    ),
  deleteInboxesPrivate: id =>
    privateApi(`/mail/v1/inboxes/${id}`, method.delete),
  markReadInboxesPrivate: id =>
    privateApi(`/mail/v1/inboxes/${id}/mark-as-read`, method.put)
};
