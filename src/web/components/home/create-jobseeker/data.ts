import { Resources } from '@/resources';

export const listContentHome = [
  {
    id: 1,
    icon: '/icons/create-jobseeker-home/posting.png',
    title: 'Đăng tuyển miễn phí',
    description:
      'Đăng tuyển dụng dễ dàng và bước đi tiếp cận hàng nghìn ứng viên tiềm năng và nhận hồ sơ ngay hôm nay!',
    url: Resources.pages.postingFlow,
    isAuth: true
  },
  {
    id: 2,
    icon: '/icons/create-jobseeker-home/manage-candidate.png',
    title: 'Quản lý tin đăng tuyển dụng',
    description:
      'Quản lý mọi tin đăng dễ dàng – kiểm soát toàn quyền tuyển dụng trong tầm tay',
    url: Resources.pages.manageListing,
    isAuth: true
  },
  {
    id: 3,
    icon: '/icons/create-jobseeker-home/manage-listing.png',
    title: 'Quản lý hồ sơ ứng viên',
    description:
      'Theo dõi, phân loại và quản lý toàn bộ ứng viên một cách dễ dàng, tiết kiệm thời gian và nâng cao hiệu quả tuyển dụng',
    url: Resources.pages.manageCandidates,
    isAuth: true
  },
  {
    id: 4,
    icon: '/icons/create-jobseeker-home/list-candidate.png',
    title: 'Ứng viên tiềm năng',
    description:
      'Khám phá kho ứng viên tiềm năng và tiếp cận nhanh những người phù hợp nhất cho vị trí bạn cần',
    url: Resources.pages.candidates,
    isAuth: false
  }
];
