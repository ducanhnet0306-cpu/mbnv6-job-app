const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL;

export const Resources = {
  gtm: `${process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID}`,
  icon: {
    backgroundIcons: staticUrl + "/images/static/common.png",
    logo: staticUrl + "/logo/vieclam.svg",
    staticUrl: staticUrl
  },
  images: {
    staticUrl: staticUrl,
    og_image: staticUrl + "/images/mbn-og-image.png"
  },
  url: {
    rootUrl: `${process.env.NEXT_PUBLIC_ROOT}`
  },
  pages: {
    register: `${process.env.NEXT_PUBLIC_REGISTER_PAGE}`,
    login: `${process.env.NEXT_PUBLIC_LOGIN_PAGE}`,
    classified: `${process.env.NEXT_PUBLIC_ROOT}/rao-vat`
  },
  config: {
    FB_APP_ID: process.env.NEXT_PUBLIC_FB_APP_ID,
    ZALO_OAID: process.env.NEXT_PUBLIC_ZALO_OAID
  }
};
