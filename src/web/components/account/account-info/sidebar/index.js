import {
  AccountInfoContentLeft,
  AccountInfoDetailMenuWrapper,
  AccountManageWrapper,
  JobseekerInfo,
  SocialWrapper
} from './style';
import PersonalMenu from '@/components/common/personal-menu';

const AccountInfoSidebar = ({
  data,
  displayPC,
  displayMobile,
  menuConfig,
  authorized,
  config,
  citiesConfig,
  jobConfig,
  authType,
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  return (
    <>
      <AccountInfoContentLeft
        displayPC={displayPC}
        displayMobile={displayMobile}
      >
        <div className="wrapper">
          <JobseekerInfo
            authorized={authorized}
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
            self={data}
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
          />
          <AccountInfoDetailMenuWrapper>
            <PersonalMenu
              authorized={authorized}
              menuConfig={menuConfig}
              self={data}
              config={config}
              authType={authType}
              isSidebar={true}
              setOpenLogin={setOpenLogin}
              setStep={setStep}
              setReturnUrl={setReturnUrl}
            />
          </AccountInfoDetailMenuWrapper>
          {data?.manage_by > 0 && (
            <AccountManageWrapper>
              <img alt="" src="/images/nvcs.png" width={44} height={44} />

              <div className="info">
                <div className="title">Nhân viên chăm sóc:</div>
                <span className="name">{data.manage_name}</span>
                <SocialWrapper>
                  {data.manage_mobile && (
                    <a href={'tel:' + data.manage_mobile}>
                      <img
                        src={'/icons/nvcs-phone.svg'}
                        alt=""
                        className="small"
                        width={24}
                        height={24}
                      />
                      <span>{data.manage_mobile}</span>
                    </a>
                  )}

                  {data.manage_zalo && (
                    <a href={'https://zalo.me/' + data.manage_zalo}>
                      <img
                        src={'/icons/nvcs-zalo.svg'}
                        alt=""
                        width={24}
                        height={24}
                      />
                      <span>{data.manage_zalo}</span>
                    </a>
                  )}
                </SocialWrapper>
              </div>
            </AccountManageWrapper>
          )}
        </div>
      </AccountInfoContentLeft>
    </>
  );
};

export default AccountInfoSidebar;
