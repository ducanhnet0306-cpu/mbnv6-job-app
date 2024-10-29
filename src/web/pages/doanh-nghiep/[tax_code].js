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
import { useRouter } from 'next/router';
import React from 'react';

const Organization = ({ categoryConfig, detail, jobs, jobConfig }) => {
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
        totalJobs={jobs.total}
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
  const commonConfig = await getCommonConfig();
  const getOrganizationDetail = getApiResp(orgServices.getOrganizationDetail, {
    tax_code: query.tax_code
  });
  const getClassifiedsRecruiting = getApiResp(
    classifiedServices.getClassifiedsRecruiting,
    { org_id: query.org_id, limit: 3, offset: 0 }
  );
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});

  const [detail, jobs, jobConfig] = await Promise.all([
    getOrganizationDetail,
    getClassifiedsRecruiting,
    jobConfigTask
  ]);

  const menuConfig = commonConfig.config;

  return {
    menuConfig,
    categoryConfig: commonConfig.categories,
    footer: commonConfig.footer,
    detail,
    jobs: jobs || {},
    jobConfig
  };
};

export default Organization;
