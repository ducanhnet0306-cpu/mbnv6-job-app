const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL;

console.log('process.env.NEXT_PUBLIC_ROOT :>> ', process.env.NEXT_PUBLIC_ROOT);

export const Resources = {
  gtm: `${process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID}`,
  icon: {
    backgroundIcons: staticUrl + "/images/static/common.png",
    logo: staticUrl + "/logo/vieclam.svg"
  },
  url: {
    rootUrl: `${process.env.NEXT_PUBLIC_ROOT}`
  },
  pages: {
    register: `${process.env.NEXT_PUBLIC_REGISTER_PAGE}`,
    login: `${process.env.NEXT_PUBLIC_LOGIN_PAGE}`
  }
};
