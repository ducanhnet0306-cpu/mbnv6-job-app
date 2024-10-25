import { method, privateApi, publicApi, uploadApiOrgs } from './api';

export const uploadService = {
  mediasRequest: p => publicApi('/job/v1/medias/request', method.post, p),
  uploadOrgs: (header, body) => uploadApiOrgs('orgs', header, body),
  postMediaOrgs: p => privateApi('/job/v1/org-medias', method.post, p),
  delateMediaOrgs: (p, hasBody) => {
    // hasBody: true khi xóa bằng url
    const url = hasBody ? `/job/v1/org-medias` : `/job/v1/org-medias/${p.id}`;
    return privateApi(url, method.delete, hasBody ? bodyRequest : undefined);
  }
};
