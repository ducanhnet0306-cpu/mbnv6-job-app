import { BannerData } from '.';

export const bannerDataSuitable: BannerData = {
  title: {
    name: 'Việc làm phù hợp',
    color: 'text-[#078959]'
  },
  description:
    'Những công việc phù hợp nhất với bạn dựa trên mong muốn, kỹ năng và kinh nghiệm.',
  image: {
    src: '/images/banner/suitable-job.png',
    width: 160,
    height: 200,
    alt: ''
  },
  benefits: ['Cập nhật mỗi ngày', 'Dành cho bạn', 'Việc hot mỗi ngày'],
  gradient:
    'linear-gradient(339deg, rgba(255, 255, 255, 0.00) 14.75%, rgba(161, 255, 174, 0.20) 100.1%)',
  backgroundColor: '#F6FCFF',
  isSuitable: true
};
