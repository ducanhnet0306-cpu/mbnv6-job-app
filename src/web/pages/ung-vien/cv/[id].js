import { Constant, Resources } from '@/resources';
import { redirect } from 'next/dist/server/api-utils';

const Candidate = props => {
  return <></>;
};

Candidate.config = {
  auth: false,
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true
    },
    sidebar: true,
    footer: true,
    onTop: true,
    isListing: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Candidate.getInitialProps = async ({ res, query }) => {
  const { id } = query;
  if (res && id) {
    redirect(res, 301, Resources.pages.candidatesDetail(id));
    res.end();
  }
};

export default Candidate;
