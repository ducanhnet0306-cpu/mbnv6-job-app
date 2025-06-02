import { Constant, Resources } from '@/resources';
import { handleRedirect } from '@/utils/redirect';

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
      showSearch: true,
      showLogo: true
    },
    sidebar: true,
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true
};

Candidate.getInitialProps = async ({ res, query }) => {
  const { id } = query;
  handleRedirect(res, 301, Resources.pages.candidatesDetail(id));
};

export default Candidate;
