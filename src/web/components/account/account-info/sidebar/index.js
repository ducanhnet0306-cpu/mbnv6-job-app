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
  authorized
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
    } else {
      router.replace(Resources.pages.createJobseeker);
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
            reloadJobseeker={getJobSeeker}
          />

          <AccountInfoDetailMenuWrapper>
            <PersonalMenu
              authorized={authorized}
              menuConfig={menuConfig}
              self={data}
            />
          </AccountInfoDetailMenuWrapper>

          {data?.manage_by > 0 && (
            <AccountManageWrapper>
              <h5>Nhân viên chăm sóc: </h5>
              <h6>{data.manage_name}</h6>
              <SocialWrapper>
                {data.manage_mobile && (
                  <a
                    className="social-wrapper"
                    href={'tel:' + data.manage_mobile}
                  >
                    <img src={'/icons/phone.svg'} alt="" className="small" />
                    <span>{data.manage_mobile}</span>
                  </a>
                )}
                {data.manage_zalo && (
                  <a
                    className="social-wrapper"
                    href={'https://zalo.me/' + data.manage_zalo}
                  >
                    <img src={'/images/zalo.png'} alt="" />
                    <span>{data.manage_zalo}</span>
                  </a>
                )}
              </SocialWrapper>
            </AccountManageWrapper>
          )}
        </div>
      </AccountInfoContentLeft>
    </>
  );
};

export default AccountInfoSidebar;
