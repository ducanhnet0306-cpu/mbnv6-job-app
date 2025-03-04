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
