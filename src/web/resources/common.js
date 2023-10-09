const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL;
const MBNUrl = process.env.NEXT_PUBLIC_MUABAN_URL;

export const Resources = {
  gtm: `${process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID}`,
  icon: {
    logo: staticUrl + '/logo/vieclam.svg',
    staticUrl: staticUrl
  },
  images: {
    staticUrl: staticUrl,
    og_image: staticUrl + '/images/mbn-og-image.png',
    defaultAvatar: staticUrl + '/images/avatar-default.png',
    defaultThumb: '/images/category-2.png',
    defaultCompany: '/icons/default-company.svg'
  },
  url: {
    rootUrl: `${process.env.NEXT_PUBLIC_ROOT}`
  },
  pages: {
    register: `${process.env.NEXT_PUBLIC_REGISTER_PAGE}`,
    login: `${process.env.NEXT_PUBLIC_LOGIN_PAGE}`,
    classified: `${process.env.NEXT_PUBLIC_ROOT}/rao-vat`,
    candidates: '/candidates',
    jobseeker: '/jobseeker',
    recruiters: '/recruiters',
    listing: '/viec-lam',
    createJobseeker: '/create-jobseeker',
    appliedCandidates: '/dashboard/candidates'
  },
  mbnPages: {
    login: path =>
      `${MBNUrl}/account/login?returnUrl=${process.env.NEXT_PUBLIC_ROOT}${
        path || ''
      }`,
    addPost: `${MBNUrl}/dang-tin`
  },
  config: {
    FB_APP_ID: process.env.NEXT_PUBLIC_FB_APP_ID,
    ZALO_OAID: process.env.NEXT_PUBLIC_ZALO_OAID
  }
};
