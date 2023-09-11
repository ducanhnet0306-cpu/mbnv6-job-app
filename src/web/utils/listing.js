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
