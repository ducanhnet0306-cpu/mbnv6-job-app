import { AccountNavigator } from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import OrganizationDetail from '@/components/organization-detail';
import { Constant, Resources } from '@/resources';
import {
  classifiedServices,
  commonServices,
  getApiResp,
  getCommonConfig,
  orgServices
} from '@/services';
import { getIdFromUrl } from '@/utils/common';
import { friendlyOrgUrl, seoOrganization } from '@/utils/organization';
import { handleRedirect } from '@/utils/redirect';
import { useRouter } from 'next/router';

const Organization = ({ categoryConfig, detail, jobs, jobConfig, seo }) => {
  const router = useRouter();

  //-----------------------Functions--------------------
  const onBack = () => {
    if (window.history.length > 1) {
      router.push('/');
    } else {
      router.push(Resources.pages.listing);
    }
  };

  return (
    <>
      <Meta {...seo} onlyTitle={true} />
      <AccountNavigator
        title="Thông tin công ty"
        btnLeft
        btnRight={() => {}}
        onPrev={onBack}
      />
      <OrganizationDetail
        data={detail}
        jobs={jobs}
        categoryConfig={categoryConfig}
        jobConfig={jobConfig}
        onBack={onBack}
      />
    </>
  );
};

Organization.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showTool: true
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Organization.getInitialProps = async ({ res, query }) => {
  const { org_id } = query;
  const pathCurrent = `/doanh-nghiep/${query.id}`;
  const orgId = org_id ? org_id : getIdFromUrl(query.id);

  const commonConfig = await getCommonConfig();
  const getOrganizationDetail = getApiResp(orgServices.getOrganizationDetail, {
    org_id: orgId
  });

  const getClassifiedsRecruiting = getApiResp(
    classifiedServices.getClassifiedsRecruiting,
    { org_id: orgId, limit: 10, offset: 0 }
  );
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});

  const [detail, jobs, jobConfig] = await Promise.all([
    getOrganizationDetail,
    getClassifiedsRecruiting,
    jobConfigTask
  ]);

  const menuConfig = commonConfig.config;

  if (!detail) {
    handleRedirect(res, 302, '/doanh-nghiep');
  }

  const pathDetail = friendlyOrgUrl(detail?.name, detail?.id);
  if (pathCurrent !== pathDetail) {
    handleRedirect(res, 301, pathDetail);
  }

  let seo = {};
  if (detail?.name) {
    seo = seoOrganization(detail.name, detail.id);
  }

  return {
    menuConfig,
    categoryConfig: commonConfig.categories,
    footer: commonConfig.footer,
    detail,
    jobs: jobs || {},
    jobConfig,
    seo
  };
};

export default Organization;
