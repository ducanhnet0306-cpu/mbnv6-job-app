const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL;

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
    login: path =>
      `${process.env.NEXT_PUBLIC_MUABAN_URL}/account/login?returnUrl=${process.env.NEXT_PUBLIC_ROOT}${path}`,
    classified: `${process.env.NEXT_PUBLIC_ROOT}/rao-vat`,
    candidates: '/candidates',
    jobseeker: '/jobseeker',
    recruiters: '/recruiters',
    listing: '/viec-lam',
    createJobseeker: '/create-jobseeker'
  },
  config: {
    FB_APP_ID: process.env.NEXT_PUBLIC_FB_APP_ID,
    ZALO_OAID: process.env.NEXT_PUBLIC_ZALO_OAID
  }
};
