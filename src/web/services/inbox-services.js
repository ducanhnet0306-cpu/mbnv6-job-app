import queryString from 'query-string';
import { method, privateApi, publicApi } from './api';
import { getCache } from './cache';

const publicData = {
  common: {
    is_view_more: false,
    items: [
      {
        icon_url: 'https://www.cdnurl.com/ung-vien-ung-tuyen.png',
        id: 105,
        is_read: true,
        message_id: 105,
        publish_at: '2023-06-13T10:59:25.57+07:00',
        subject: 'new msg 2',
        target_url: 'new msg 2',
        type_name: 'Ứng viên ứng tuyển',
        is_read_only: true,
        created: '2023-06-13T11:00:36.845334+07:00',
        created_display: '13/06/2023',
        code: 'ung-vien-ung-tuyen',
        send_date: '11:00 13/06/2023'
      },
      {
        icon_url: 'https://www.cdnurl.com/tin-tuc-moi.png',
        id: 91,
        is_read: true,
        message_id: 91,
        publish_at: '2022-08-03T10:26:47.724566+07:00',
        subject: 'Tin tức mới',
        target_url: '',
        type_name: 'Tin tức mới',
        is_read_only: true,
        created: '2022-08-17T09:01:38.300565+07:00',
        created_display: '03/08/2022',
        code: 'tin-tuc-moi',
        send_date: '09:01 17/08/2022'
      }
    ],
    total: 0
  },
  candidate: {
    is_view_more: true,
    items: [
      {
        icon_url: 'https://www.cdnurl.com/ung-vien-ung-tuyen.png',
        id: 673,
        is_read: false,
        message_id: 0,
        publish_at: '2023-10-22T14:53:22.122077+07:00',
        subject:
          ' vừa ứng tuyển qua tin đăng Gõ tiếng Việt có dấu Gõ tiếng Việt có dấu của bạn.',
        target_url: '/dashboard/candidates/26',
        type_name: 'Ứng viên ứng tuyển',
        is_read_only: false,
        created: '2023-10-22T14:53:22.122077+07:00',
        created_display: '22/10/2023',
        code: 'ung-vien-ung-tuyen',
        action: 'redirect',
        send_date: '14:53 22/10/2023'
      },
      {
        icon_url: 'https://www.cdnurl.com/ung-vien-ung-tuyen.png',
        id: 671,
        is_read: false,
        message_id: 0,
        publish_at: '2023-10-22T14:52:47.456149+07:00',
        subject:
          ' vừa ứng tuyển qua tin đăng Gõ tiếng Việt có dấu Gõ tiếng Việt có dấu của bạn.',
        target_url: '/dashboard/candidates/26',
        type_name: 'Ứng viên ứng tuyển',
        is_read_only: false,
        created: '2023-10-22T14:52:47.456149+07:00',
        created_display: '22/10/2023',
        code: 'ung-vien-ung-tuyen',
        action: 'redirect',
        send_date: '14:52 22/10/2023'
      }
    ],
    total: 2
  },
  total_unreads: 2
};

export const inboxServices = {
  getLatestPublicInboxes: () => {
    const url = '/mail/v1/inboxes/latest?site_id=3';
    return getCache(url, () => publicApi(url));
  },
  getLatestPrivateInboxes: () =>
    new Promise(r => r({ success: true, data: publicData })),
  //privateApi(`/mail/v1/inboxes/job-latest`),
  getCommonInboxes: p =>
    privateApi(`/mail/v1/inboxes/job-common?${queryString.stringify(p)}`),
  getCandidateInboxes: p =>
    privateApi(`/mail/v1/inboxes/job-candidate?${queryString.stringify(p)}`),
  deleteInbox: id => privateApi(`/mail/v1/inboxes/${id}`, method.delete),
  markInboxAsRead: id =>
    privateApi(`/mail/v1/inboxes/${id}/mark-as-read`, method.put)
};
