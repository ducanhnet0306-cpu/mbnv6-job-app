import { userServices } from '@/services';

const getTokenRequest = async () => {
  const resp = await userServices.tokenRequest();
  return resp.success ? resp.data.key : '';
};

const MBNUrl = process.env.NEXT_PUBLIC_MUABAN_URL || '';

export const redirectToMBN = async (url, authorized, blank) => {
  try {
    const newUrl = url?.startsWith('https') ? url : `${MBNUrl}${url}`;
    const target = new URL(newUrl);

    if (authorized) {
      const key = await getTokenRequest();
      if (key) {
        target.searchParams.append('key', key);
      }
    }
    const finalUrl = target.toString();

    if (blank) {
      window.open(finalUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = finalUrl;
    }
  } catch (error) {
    window.location.href = MBNUrl;
  }
};
