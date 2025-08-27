import { Constant } from '@/resources';
import { classifiedServices } from '@/services';

export const convertURLtoID = url => {
  return url.replace(/[^a-zA-Z0-9]/g, '');
};

export const convertURLtoIDNoPage = url => {
  return convertURLtoID(url.split('#')[0]);
};

export const SortItems = [
  { id: 0, name: 'Mặc định' },
  { id: 99, name: 'Tuyển gấp' },
  { id: 999, name: 'Tin xác thực' }
];

export const trackingImpression = async list => {
  // if (list && list.length == 0) return;
  // let arr = [];
  // while (list.length > 0) {
  //   arr.push(list.pop());
  // }
  // if (arr.length > 0) {
  //   const ids = arr;
  //   const k = Constant.storageKey.mbn_cid;
  //   const p = { ids, client_id: localStorage.getItem(k) };
  //   const resp = await classifiedServices.addTrackingImpression(p);
  //   if (resp.success) {
  //     const clientId = resp.data?.client_id || '';
  //     if (clientId !== '') {
  //       localStorage.setItem(k, clientId);
  //     }
  //   }
  // }
};

export const trackingView = async (id, oid) => {
  const k = Constant.storageKey.mbn_cid;
  const p = { id, client_id: localStorage.getItem(k), oid };
  const resp = await classifiedServices.addTrackingView(p);
  if (resp.success) {
    const clientId = resp.data?.client_id || '';
    if (clientId !== '') {
      localStorage.setItem(k, clientId);
    }
  }
};

export const trackingContact = async (id, oid, contact_type) => {
  const k = Constant.storageKey.mbn_cid;
  const p = { id, client_id: localStorage.getItem(k), oid, contact_type };
  const resp = await classifiedServices.addTrackingContact(p);
  if (resp.success) {
    const clientId = resp.data?.client_id || '';
    if (clientId !== '') {
      localStorage.setItem(k, clientId);
    }
  }
};
