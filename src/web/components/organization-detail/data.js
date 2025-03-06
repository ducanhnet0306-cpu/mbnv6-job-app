export const BreadcrumbBusiness = id => [
  {
    url: '/',
    name: 'Trang chủ'
  },
  {
    url: '/doanh-nghiep',
    name: 'Danh sách công ty'
  },
  {
    url: `/doanh-nghiep/${id}`,
    name: 'Chi tiết công ty'
  }
];

export const CoverList = [
  '/images/business-cover/cover-1.jpg',
  '/images/business-cover/cover-2.jpg',
  '/images/business-cover/cover-3.jpg',
  '/images/business-cover/cover-4.jpg',
  '/images/business-cover/cover-5.jpg',
  '/images/business-cover/cover-6.jpg'
];
