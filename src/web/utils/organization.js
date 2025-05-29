import { friendlyStr, toPascalCaseWithSpaces } from './common';

const formatDate = () => {
  const date = new Date();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  return `${month}/${year}`;
};

export const seoOrganization = (name, id) => {
  name = toPascalCaseWithSpaces(name);
  const dayTime = formatDate();
  return {
    title: `Tuyển dụng việc làm tại ${name} mới nhất T${dayTime}`,
    description: `${name} tuyển dụng việc làm với nhiều vị trí hấp dẫn. Ứng tuyển việc làm ${name} ngay trên Vieclam.net nhanh chóng tại đây!`,
    canonical: friendlyOrgUrl(name, id)
  };
};

export const friendlyOrgUrl = (str = '', id) =>
  '/doanh-nghiep/' + friendlyStr(str) + '-id' + id;
