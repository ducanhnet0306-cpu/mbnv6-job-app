import { uploadApi } from './api';

export const uploadAWSService = {
  uploadAvatar: p => uploadApi('/avatars', p),
  uploadImg: p => uploadApi('/images', p)
};
