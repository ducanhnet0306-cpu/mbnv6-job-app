import queryString from 'query-string';

const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL;
const MBNUrl = process.env.NEXT_PUBLIC_MUABAN_URL;
const rootUrl = process.env.NEXT_PUBLIC_ROOT;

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
    rootUrl: rootUrl
  },
  pages: {
    classified: `/rao-vat`,
    candidates: '/candidates',
    jobseeker: '/jobseeker',
    recruiters: '/recruiters',
    listing: '/tim-viec-lam',
    createJobseeker: '/create-jobseeker',
    appliedCandidates: '/dashboard/candidates',
    personal: '/dashboard/personal'
  },
  mbnPages: {
    deposit: p => `${MBNUrl}/dashboard/deposit#${queryString.stringify(p)}`,
    coupon: `${MBNUrl}/dashboard/coupon`,
    transactions: `${MBNUrl}/dashboard/transactions`,
    invoices: `${MBNUrl}/dashboard/invoices`,
    profile: `${MBNUrl}/dashboard/profile`,
    changePassword: `${MBNUrl}/dashboard/profile/change-password`,
    register: `${MBNUrl}/account/register`,
    login: path => `${MBNUrl}/account/login?returnUrl=${rootUrl}${path || ''}`,
    addPost: `${MBNUrl}/dang-tin`,
    logout: path => `${MBNUrl}/account/logout?returnUrl=${rootUrl}${path || ''}`
  },
  config: {
    FB_APP_ID: process.env.NEXT_PUBLIC_FB_APP_ID,
    ZALO_OAID: process.env.NEXT_PUBLIC_ZALO_OAID
  }
};
