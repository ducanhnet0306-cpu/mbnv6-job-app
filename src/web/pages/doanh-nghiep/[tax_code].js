import { AccountNavigator } from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import OrganizationDetail from '@/components/organization-detail';
import { Constant } from '@/resources';
import {
  classifiedServices,
  getApiResp,
  getCommonConfig,
  jobServices
} from '@/services';
import { useRouter } from 'next/router';
import React from 'react';

const Organization = ({ categoryConfig, detail, jobs }) => {
  const router = useRouter();

  //-----------------------Functions--------------------
  const onBack = () => {
    router.back();
  };

  return (
    <>
      <Meta title="Thông tin công ty" />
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
      showSearch: false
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

Organization.getInitialProps = async ({ query }) => {
  const router = useRouter();
  const commonConfig = await getCommonConfig();
  const getOrganizationDetail = getApiResp(jobServices.getOrganizationDetail, {
    tax_code: router.query.tax_code
  });
  const getClassifiedsRecruiting = getApiResp(
    classifiedServices.getClassifiedsRecruiting,
    { org_id: query.org_id }
  );

  const [detail, jobs] = await Promise.all([
    getOrganizationDetail,
    getClassifiedsRecruiting
  ]);

  return {
    categoryConfig: commonConfig.categories,
    footer: commonConfig.footer,
    detail,
    jobs
  };
};

export default Organization;
