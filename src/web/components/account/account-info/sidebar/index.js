import {
  AccountInfoContentLeft,
  AccountInfoDetailMenuWrapper,
  AccountManageWrapper,
  SocialWrapper
} from './style';
import PersonalMenu from '@/components/common/personal-menu';
import { jobseekerServices } from '@/services';
import { useEffect, useState } from 'react';
import { JobseekerProfile } from './jobseeker-info';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';

const AccountInfoSidebar = ({
  data,
  displayPC,
  displayMobile,
  menuConfig,
  authorized,
  config,
  citiesConfig,
  jobConfig
}) => {
  const router = useRouter();

  const [jobseeker, setJobseeker] = useState();

  useEffect(() => {
    if (authorized) {
      getJobSeeker();
    }
  }, [authorized]);

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
    }
  };

  const onViewJobseeker = () => {
    router.push(Resources.pages.jobseeker);
  };

  return (
    <>
      <AccountInfoContentLeft
        displayPC={displayPC}
        displayMobile={displayMobile}
      >
        <div className="wrapper">
          <JobseekerProfile
            jobseeker={jobseeker}
            onView={onViewJobseeker}
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
            self={data}
          />

          <AccountInfoDetailMenuWrapper>
            <PersonalMenu
              authorized={authorized}
              menuConfig={menuConfig}
              self={data}
              config={config}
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
                      />
                      <span>{data.manage_mobile}</span>
                    </a>
                  )}

                  {data.manage_zalo && (
                    <a href={'https://zalo.me/' + data.manage_zalo}>
                      <img src={'/icons/nvcs-zalo.svg'} alt="" />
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
