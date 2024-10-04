import { AccountNavigator } from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import OrganizationDetail from '@/components/organization-detail';
import { Constant } from '@/resources';
import { jobServices } from '@/services';
import { useRouter } from 'next/router';
import queryString from 'query-string';
import React, { useEffect, useState } from 'react';

const Organization = () => {
  const router = useRouter();

  const [detail, setDetail] = useState(null);

  //-----------------------Effects--------------------
  useEffect(() => {
    const { tax_code, id } = queryString.parse(location.hash);
    // if (tax_code && id) {
    //   getOrganizationDetail(id, tax_code);
    // }
    getOrganizationDetail(id, tax_code);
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

  return (
    <>
      <Meta title="Thông tin công ty" />
      <AccountNavigator
        title="Thông tin công ty"
        btnLeft
        btnRight={() => {}}
        onPrev={onBack}
      />
      <OrganizationDetail data={detail} />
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
      main: true,
      mobile: true,
      showSearch: false,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

export default Organization;
