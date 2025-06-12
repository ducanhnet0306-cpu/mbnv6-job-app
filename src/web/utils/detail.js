import { classifiedServices } from '@/services';
import { rsa } from './rsa-oaep';
import { toast } from 'react-toastify';

export const getEncryptedPhone = async (classifiedId, phoneEnc, userId = 0) => {
  const data = await rsa.encrypt(`${userId}|${phoneEnc}`);
  const resp = await classifiedServices.showPhone({ data, id: classifiedId });
  if (resp.success) {
    return resp.data.phone;
  } else {
    toast.error(resp.error.message);
    return '';
  }
};
