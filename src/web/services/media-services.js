import { method, privateApi } from './api';

export const mediaServices = {
  postMedia: p => privateApi('/media/v1/medias', method.post, p),
  putRotate: (id, p) =>
    privateApi(`/media/v1/medias/${id}/rotate`, method.put, p),
  deleteMediaById: id => privateApi(`/media/v1/medias/${id}`, method.delete)
};
