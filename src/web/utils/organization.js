import { formatDate, friendlyStr, toPascalCaseWithSpaces } from './common';

export const seoOrganization = (name, id) => {
  const now = new Date();
  name = toPascalCaseWithSpaces(name);
  const dayTime = formatDate(now, 'MM/yyyy');

  return {
    title: `Tuyển dụng việc làm tại ${name} mới nhất T${dayTime}`,
    description: `${name} tuyển dụng việc làm với nhiều vị trí hấp dẫn. Ứng tuyển việc làm ${name} ngay trên Vieclam.net nhanh chóng tại đây!`,
    canonical: friendlyStr(name, id)
  };
};

export const friendlyOrgUrl = (str = '', id) =>
  '/doanh-nghiep/' + friendlyStr(str) + '-id' + id;
