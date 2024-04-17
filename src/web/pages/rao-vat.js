import { Resources } from '@/resources';
import { redirect } from 'next/dist/server/api-utils';

const TempPage = () => {
  return <></>;
};

TempPage.getInitialProps = ({ res }) => {
  const redirectUrl = Resources.pages.listing;
  if (res) {
    redirect(res, 302, redirectUrl);
    res.end();
  } else {
    window.location.replace(redirectUrl);
  }
};

export default TempPage;
