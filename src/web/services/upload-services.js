import { method, privateApi, publicApi, uploadApiOrgs } from './api';

export const uploadService = {
  mediasRequest: p => publicApi('/job/v1/medias/request', method.post, p),
  uploadOrgs: (header, body) => uploadApiOrgs('orgs', header, body),
  postMediaOrgs: p => privateApi('/job/v1/org-medias', method.post, p),
  delateMediaOrgs: (p, hasBody) => {
    const userIdParam = p?.user_id ? `?user_id=${p.user_id}` : '';

    // recruiter_id mặc định 0 -> Trường hợp is_cpanel thì gửi thêm
    const bodyRequest = {
      url: p.url,
      recruiter_id: p?.user_id ? p.user_id : 0
    };

    // hasBody: true khi xóa bằng url
    const url = hasBody
      ? `/job/v1/org-medias`
      : `/job/v1/org-medias/${p.id}${userIdParam}`;
    return privateApi(url, method.delete, hasBody ? bodyRequest : undefined);
  }
};
