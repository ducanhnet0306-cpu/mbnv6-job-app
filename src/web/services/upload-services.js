import { method, privateApi, publicApi, uploadApiOrgs } from './api';

export const uploadService = {
  mediasRequest: p => publicApi('/job/v1/medias/request', method.post, p),
  uploadOrgs: (header, body) => uploadApiOrgs('orgs', header, body),
  postMediaOrgs: p => privateApi('/job/v1/org-medias', method.post, p)
};
