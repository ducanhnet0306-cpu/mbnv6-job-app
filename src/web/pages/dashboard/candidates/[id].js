import { storage } from '@/browser/storage';
import AccountInfoSidebar from '@/components/account/account-info/sidebar';
import {
  AccountContainer,
  AccountContentMain,
  AccountContentWrapper,
  AccountNavigator,
  AccountWrapper,
  PageSectionGap
} from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import CandidateDetailContent from '@/components/dashboard/candidates/detail';
import { ModalPassword } from '@/components/dashboard/candidates/modal/modal-password';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant } from '@/resources';
import { commonServices, getCommonConfig } from '@/services';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

const Candidates = ({ citiesConfig, menuConfig, config }) => {
  const router = useRouter();
  const {
    state: {
      user: { self, authorized }
    },
    dispatch
  } = useAppContext();

  const [openResetPassword, setOpenResetPassword] = useState(false);
  const [jobConfig, setJobConfig] = useState({});

  //** Effects */
  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }

    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.employer }
    });
  }, []);

  useEffect(() => {
    const dataResetPassword = storage.getCache(
      Constant.storageKey.agent_reset_password
    );
    if (self && dataResetPassword?.user_id === self.id) {
      setOpenResetPassword(true);
    }
  }, [self]);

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

  const onCompleteResetPassword = () => {
    storage.removeCache(Constant.storageKey.agent_reset_password);
    setOpenResetPassword(false);
  };

  return (
    <>
      <Meta title="Quản lý ứng viên" />

      <AccountWrapper bgMobileWhite={true}>
        <AccountNavigator
          title="Hồ sơ ứng viên"
          onPrev={onBack}
          btnLeft={true}
          btnRight={() => <div></div>}
        />
        <AccountContainer paddingMobileZero={true}>
          <AccountContentWrapper>
            <AccountInfoSidebar
              data={self}
              displayPC={true}
              displayMobile={false}
              menuConfig={menuConfig}
              authorized={authorized}
              config={config}
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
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

      {openResetPassword && <ModalPassword onClose={onCompleteResetPassword} />}
    </>
  );
};

Candidates.config = {
  auth: true,
  layout: Constant.layout.style.common,
  footer: false,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: false,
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

Candidates.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    citiesConfig: commonConfig.cities,
    menuConfig: commonConfig.config
  };
};

export default Candidates;
