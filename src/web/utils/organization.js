import { formatDate } from './common';

const toPascalCaseWithSpaces = str => {
  return str
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const seoOrganization = name => {
  const now = new Date();
  name = toPascalCaseWithSpaces(name);
  const dayTime = formatDate(now, 'MM/yyyy');
  return {
    title: `Tuyển dụng việc làm tại ${name} mới nhất ${dayTime}`,
    description: `${name} tuyển dụng việc làm với nhiều vị trí hấp dẫn. Ứng tuyển việc làm ${name} ngay trên Vieclam.net nhanh chóng tại đây!`
  };
};

const friendlyStr = name => {
  let slug = name.toLowerCase();
  slug = slug.replace(/\([^)]*\)/g, '');
  slug = slug.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  slug = slug.replace(/[^a-z0-9\s-]/g, '');
  slug = slug.trim().replace(/\s+/g, '-');
  slug = slug.replace(/-+/g, '-');
  return slug;
};

export const friendlyOrgUrl = (str = '', id) =>
  '/doanh-nghiep/' + friendlyStr(str) + '-id' + id;

export const getOrganizationId = url => {
  const match = url.match(/-id(\d+)$/);
  return match ? match[1] : null;
};
