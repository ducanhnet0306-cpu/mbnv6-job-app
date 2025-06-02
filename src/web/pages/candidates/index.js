import { Constant, Resources } from '@/resources';
import { handleRedirect } from '@/utils/redirect';

const Candidates = props => {
  return <></>;
};

Candidates.config = {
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
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false,
      showLogo: false,
      showBack: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Candidates.getInitialProps = async ({ res, query }) => {
  handleRedirect(res, 301, Resources.pages.candidates);
};

export default Candidates;
