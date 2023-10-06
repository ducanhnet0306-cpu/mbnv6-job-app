import { method, privateApi } from './api';

const dataTest = [
  {
    id: 0,
    is_read: false,
    message_id: 0,
    publish_at: '2023-10-03T00:00:00+07:00',
    subject:
      'Mua Bán thay đôi cách tặng dịch vụ kể từ 5/9/2023. Click để xem chi tiết',
    target_url:
      'https://muaban.net/wiki/muaban-net-thay-doi-cach-tang-dich-vu/',
    type_name: 'Thông báo cập nhật',
    is_read_only: true,
    created: '0001-01-01T00:00:00+07:06',
    created_display: 'Hôm nay',
    code: 'tin-tuc-moi',
    action: 'open-new-tab',
    send_date: '00:00 01/01/0001'
  },
  {
    icon_url: 'https://www.cdnurl.com/ung-vien-ung-tuyen.png',
    id: 1053,
    is_read: true,
    message_id: 0,
    publish_at: '2023-09-26T16:32:27.872939+07:00',
    subject:
      'Tân 9 vừa ứng tuyển qua tin đăng Tuyển Nhân viên toàn thời gian của bạn.',
    target_url: '/dashboard/candidates/291',
    type_name: 'Ứng viên ứng tuyển',
    is_read_only: false,
    created: '2023-09-26T16:32:27.872939+07:00',
    created_display: '26/09/2023',
    code: 'ung-vien-ung-tuyen',
    action: 'redirect',
    send_date: '16:32 26/09/2023'
  },
  {
    icon_url: 'https://www.cdnurl.com/ung-vien-ung-tuyen.png',
    id: 1052,
    is_read: false,
    message_id: 0,
    publish_at: '2023-09-26T16:31:27.152024+07:00',
    subject:
      'Tân 9 vừa ứng tuyển qua tin đăng Tuyển Nhân viên toàn thời gian của bạn.',
    target_url: '/dashboard/candidates/127',
    type_name: 'Ứng viên ứng tuyển',
    is_read_only: false,
    created: '2023-09-26T16:31:27.152024+07:00',
    created_display: '26/09/2023',
    code: 'ung-vien-ung-tuyen',
    action: 'redirect',
    send_date: '16:31 26/09/2023'
  },
  {
    icon_url: 'https://www.cdnurl.com/ung-vien-ung-tuyen.png',
    id: 1051,
    is_read: false,
    message_id: 0,
    publish_at: '2023-09-26T16:28:24.851343+07:00',
    subject:
      'Tân 9 vừa ứng tuyển qua tin đăng Tuyển Nhân viên toàn thời gian của bạn.',
    target_url: '/dashboard/candidates/291',
    type_name: 'Ứng viên ứng tuyển',
    is_read_only: false,
    created: '2023-09-26T16:28:24.851343+07:00',
    created_display: '26/09/2023',
    code: 'ung-vien-ung-tuyen',
    action: 'redirect',
    send_date: '16:28 26/09/2023'
  },
  {
    icon_url: 'https://www.cdnurl.com/ung-vien-ung-tuyen.png',
    id: 1050,
    is_read: false,
    message_id: 0,
    publish_at: '2023-09-26T16:27:24.06968+07:00',
    subject:
      'Tân 9 vừa ứng tuyển qua tin đăng Tuyển Nhân viên toàn thời gian của bạn.',
    target_url: '/dashboard/candidates/127',
    type_name: 'Ứng viên ứng tuyển',
    is_read_only: false,
    created: '2023-09-26T16:27:24.06968+07:00',
    created_display: '26/09/2023',
    code: 'ung-vien-ung-tuyen',
    action: 'redirect',
    send_date: '16:27 26/09/2023'
  },
  {
    icon_url: 'https://www.cdnurl.com/ung-vien-ung-tuyen.png',
    id: 1049,
    is_read: false,
    message_id: 0,
    publish_at: '2023-09-26T16:26:23.208408+07:00',
    subject:
      'Test DS ung vien55 vừa ứng tuyển qua tin đăng Backend Developer (.NET, C#, MySQL) của bạn.',
    target_url: '/dashboard/candidates/728',
    type_name: 'Ứng viên ứng tuyển',
    is_read_only: false,
    created: '2023-09-26T16:26:23.208408+07:00',
    created_display: '26/09/2023',
    code: 'ung-vien-ung-tuyen',
    action: 'redirect',
    send_date: '16:26 26/09/2023'
  }
];

export const inboxService = {
  getInboxesPrivate: p => {
    return new Promise(resolve => resolve({ success: true, data: dataTest }));
    // return privateApi(`/mail/v1/inboxes/${p.id}/latest?site_id=3&limit=${p.limit}&offset=${p.offset}`);
  },
  deleteInboxesPrivate: id =>
    privateApi(`/mail/v1/inboxes/${id}`, method.delete),
  markReadInboxesPrivate: id => {
    return privateApi(`/mail/v1/inboxes/${id}/mark-as-read`, method.put);
  }
};
