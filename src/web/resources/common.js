import queryString from 'query-string';

const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL;
export const MBNUrl = process.env.NEXT_PUBLIC_MUABAN_URL;
const rootUrl = process.env.NEXT_PUBLIC_ROOT;
const version = process.env.NEXT_PUBLIC_VERSION;

export const Resources = {
  generalError: 'Có lỗi xảy ra trong quá trình xử lý, bạn hãy thử lại sau!',
  gtm: `${process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID}`,
  icon: {
    logo: staticUrl + '/logo/vieclam.svg?v=' + version,
    logoFooter: staticUrl + '/logo/vieclam.svg?v=' + version,
    staticUrl: staticUrl
  },
  images: {
    staticUrl: staticUrl,
    og_image: staticUrl + '/images/mbn-og-image.png',
    defaultAvatar: staticUrl + '/images/default-avatar.png',
    defaultThumb: '/images/category-2.png',
    defaultCompany: '/icons/default-company.svg',
    mbpayLogo: '/images/mbpay/mbpay-logo-text.svg',
    loyalRankTextNormal: '/images/mbpay/mbpay-normal.svg',
    loyalRankTextBronze: '/images/mbpay/mbpay-bronze.svg',
    loyalRankTextSilver: '/images/mbpay/mbpay-silver.svg',
    loyalRankTextGold: '/images/mbpay/mbpay-gold.svg',
    loyalRankTextPlatinum: '/images/mbpay/mbpay-platinum.svg',
    loyalRankTextDiamond: '/images/mbpay/mbpay-diamond.svg',
    bgDesktop: '/images/newyear/bg_desktop.png',
    bgMobile: '/images/newyear/bg_mobi.png',
    characterDesktop: '/images/newyear/character_desktop.png',
    bgFilterDesktop: '/images/newyear/bg_filter_desktop.png'
  },
  url: {
    rootUrl: rootUrl
  },
  pages: {
    candidates: '/ung-vien',
    jobseeker: '/jobseeker',
    recruiters: '/recruiters',
    listing: '/tuyen-dung',
    createJobseeker: '/create-jobseeker',
    manageCandidates: '/dashboard/candidates',
    personal: '/dashboard/personal',
    notify: '/account/notification',
    chat: p => `/chatroom/join/${p?.user_id || 0}-${p?.classified_id || 0}`,
    employer: '/employer',
    manageListing: '/dashboard/manage-listing',
    promo: '/promo',
    buyService: '/mua-dich-vu-v2',
    addPhone: '/dashboard/profile/phones/add',
    postingFlow: '/dang-tin',
    contact: '',
    manageBusiness: '/dashboard/thong-tin-doanh-nghiep',
    candidatesDetail: id => `/chi-tiet-ung-vien/${id}`,
    suggestJDs: '/cong-viec-phu-hop',
    cvDetail: id => `/dashboard/candidates/${id}`,
    bestJobs: '/viec-lam-tot-nhat',
    suitJobs: '/viec-lam-phu-hop',
    deposit: '/dashboard/deposit'
  },
  mbnPages: {
    deposit: p =>
      `${MBNUrl}/dashboard/deposit${p ? `#${queryString.stringify(p)}` : ''}`,
    coupon: p => `${MBNUrl}/dashboard/coupon?${queryString.stringify(p)}`,
    transactions: p =>
      `${MBNUrl}/dashboard/transactions?${queryString.stringify(p)}`,
    invoices: p => `${MBNUrl}/dashboard/invoices?${queryString.stringify(p)}`,
    profile: p => `${MBNUrl}/dashboard/profile?${queryString.stringify(p)}`,
    changePassword: p =>
      `${MBNUrl}/dashboard/profile/change-password?${queryString.stringify(p)}`,
    register: `${MBNUrl}/account/register`,
    login: path => {
      const returnUrl = encodeURIComponent(`${rootUrl}${path || ''}`);
      return `${MBNUrl}/account/login?returnUrl=${returnUrl}&siteId=3`;
    },
    addPost: `${MBNUrl}/dang-tin`,
    logout: path => {
      const returnUrl = encodeURIComponent(`${rootUrl}${path || ''}`);
      return `${MBNUrl}/account/logout?returnUrl=${returnUrl}&siteId=3`;
    },
    manageListing: `${MBNUrl}/dashboard/manage-listing`,
    mbpay: `${MBNUrl}/dashboard/mbpay`,
    buyServiceJob: id =>
      `${MBNUrl}/dang-tin#classified_id=${id}&is_buy_service=true`,
    listingJob: `${MBNUrl}/viec-lam/viec-tim-nguoi`,
    wikiUpdateJobType: `https://muaban.net/wiki/thay-doi-danh-muc-va-nganh-nghe-muabannet`,
    contact: `${MBNUrl}/contact`
  },
  config: {
    FB_APP_ID: process.env.NEXT_PUBLIC_FB_APP_ID,
    ZALO_OAID: process.env.NEXT_PUBLIC_ZALO_OAID
  },
  auth: {
    login: 'Đăng nhập',
    authorize: 'Bạn cần đăng nhập!',
    forbidden: 'Bạn không thể thực hiện thao tác này!'
  },
  wiki: {
    pushClassified:
      'https://vieclam.net/wiki/thong-bao-cap-nhat-dich-vu-day-tin-tren-vieclam-net'
  }
};
