import { AccountNavigator } from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import OrganizationDetail from '@/components/organization-detail';
import { Constant } from '@/resources';
import { classifiedServices, getCommonConfig, jobServices } from '@/services';
import { useRouter } from 'next/router';
import queryString from 'query-string';
import React, { useEffect, useState } from 'react';

const Organization = ({ categoryConfig }) => {
  const router = useRouter();

  const [detail, setDetail] = useState(null);
  const [jobs, setJobs] = useState([]);

  //-----------------------Effects--------------------
  useEffect(() => {
    const { tax_code, org_id } = queryString.parse(location.hash);
    // if (tax_code && org_id) {
    //   getOrganizationDetail(org_id, tax_code);
    // }
    getOrganizationDetail(org_id, tax_code);
    getClassifiedsRecruiting(org_id);
  }, []);
  //-----------------------Functions--------------------
  const onBack = () => {
    router.back();
  };

  const getOrganizationDetail = async (id, taxCode) => {
    const resp = await jobServices.getOrganizationDetail({
      id: id,
      tax_code: taxCode
    });
    if (resp.success) {
      setDetail(resp.data);
    }
  };

  const getClassifiedsRecruiting = async id => {
    const resp = await classifiedServices.getClassifiedsRecruiting({
      org_id: id
    });
    if (resp.success) {
      setJobs(resp.data);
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

Organization.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    categoryConfig: commonConfig.categories,
    footer: commonConfig.footer
  };
};

export default Organization;
