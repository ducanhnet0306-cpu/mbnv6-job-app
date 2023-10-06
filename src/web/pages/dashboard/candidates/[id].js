import AccountInfoSidebar from '@/components/account/account-info/sidebar';
import {
  AccountContainer,
  AccountContentMain,
  AccountContentWrapper,
  AccountNavigator,
  AccountWrapper,
  PageSectionGap
} from '@/components/account/style';
import CandidateDetailContent from '@/components/dashboard/candidates/detail';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { commonServices, getCommonConfig } from '@/services';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

const Candidates = ({ citiesConfig }) => {
  const router = useRouter();
  const {
    state: {
      user: { self }
    }
  } = useAppContext();

  const [jobConfig, setJobConfig] = useState({});

  //** Effects */
  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, []);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      pageType: 'Hồ sơ ứng viên',
      pagePlatform: 'Web',
      pageCategory: 'Dashboard',
      pageCategory2: 'Hồ sơ ứng viên',
      profile_id: router.query.id
    });
  }, []);

  //** Functions */
  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const onBack = () => {
    router.back();
  };

  return (
    <>
      <AccountWrapper bgMobileWhite={true}>
        <AccountNavigator title="Hồ sơ ứng viên" onPress={onBack} />
        <AccountContainer paddingMobileZero={true}>
          <AccountContentWrapper>
            <AccountInfoSidebar
              data={self}
              displayPC={true}
              displayMobile={false}
            />

            <AccountContentMain>
              <PageSectionGap>
                <CandidateDetailContent
                  jobConfig={jobConfig}
                  self={self}
                  citiesConfig={citiesConfig}
                />
              </PageSectionGap>
            </AccountContentMain>
          </AccountContentWrapper>
        </AccountContainer>
      </AccountWrapper>
    </>
  );
};

Candidates.layoutConfig = {
  auth: true,
  layout: Constant.layout.style.account,
  desktop: {
    header: {
      main: true,
      mobile: false
    },
    footer: true,
    onTop: false
  },
  mobile: {
    header: {
      main: false,
      mobile: false
    },
    footer: false,
    onTop: false
  }
};

Candidates.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    citiesConfig: commonConfig.cities
  };
};

export default Candidates;
