export const convertURLtoID = url => {
  return url.replace(/[^a-zA-Z0-9]/g, '');
};

export const convertURLtoIDNoPage = url => {
  return convertURLtoID(url.split('#')[0]);
};
