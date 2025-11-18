import { userServices } from '@/services';

const getTokenRequest = async () => {
  const resp = await userServices.tokenRequest();
  return resp.success ? resp.data.key : '';
};

const MBNUrl = process.env.NEXT_PUBLIC_MUABAN_URL || '';

export const redirectToMBN = async (url, authorized, blank) => {
  try {
    const newUrl = url?.startsWith('https') ? url : `${MBNUrl}${url}`;
    const target = new URL(decodeURIComponent(newUrl));
    let tab = null;
    if (blank) {
      tab = window.open('about:blank', '_blank');
    }
    if (authorized) {
      const key = await getTokenRequest();
      if (key) {
        target.searchParams.append('key', key);
      }
    }
    if (blank) {
      tab.location.href = target.toString();
      return;
    }
    window.location.href = target.toString();
  } catch (error) {
    window.location.href = MBNUrl;
  }
};
