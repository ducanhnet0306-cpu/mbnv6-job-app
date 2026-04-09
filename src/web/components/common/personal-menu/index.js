import { Resources } from '@/resources';
import {
  Avatar,
  CardTitle,
  JobseekerUserInfo,
  JobseekerWrapper,
  NoProfile,
  TitleNoProfile
} from './style';
import { JobseekerBox } from '@/components/jobseeker-box';
import { useAppContext } from '@/context';
import { Button } from '../form';

import GroupMenu from '../group-menu';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export const JobseekerCard = ({
  authorized,
  self,
  jobConfig,
  citiesConfig,
  isMenu = false,
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  const router = useRouter();

  const {
    state: {
      user: { jobseeker },
      common: { isMobile }
    }
  } = useAppContext();

  const avatar = self?.image_url || Resources.images.defaultAvatar;

  const switchMobile = () => {
    if (authorized) {
      router.push(Resources.pages.employer);
    } else {
      router.push(Resources.mbnPages.login(Resources.pages.employer));
    }
  };

  const switchDesktop = () => {
    if (authorized) {
      router.push(Resources.pages.candidates);
    } else {
      router.push(Resources.pages.promo);
    }
  };

  const onClickSwitch = () => {
    isMobile ? switchMobile() : switchDesktop();
  };

  const onLogin = () => {
    setOpenLogin(true);
    setStep('login');
    setReturnUrl(window.location.href);
  };

  const onCreateJobseeker = () => {
    setOpenLogin(true);
    setStep('login');
    setReturnUrl(`${Resources.pages.createJobseeker}?is_reader=true`);
  };

  return (
    <JobseekerWrapper className={authorized ? 'auth' : ''}>
      {!authorized && (
        <>
          <Button variant={'solidBlue'} onClick={onLogin}>
            <span>Đăng nhập</span>
          </Button>

          <Button variant={'outlineGray'} onClick={onCreateJobseeker}>
            <span>Tạo hồ sơ</span>
          </Button>
        </>
      )}

      {authorized && (
        <>
          {!isMenu && (
            <JobseekerUserInfo>
              <Avatar src={avatar} alt="avatar" />
              <span className="full-name">
                {self?.full_name || self?.phone}
              </span>
            </JobseekerUserInfo>
          )}

          <JobseekerBox
            self={self}
            jobseeker={jobseeker}
            jobConfig={jobConfig}
            citiesConfig={citiesConfig}
            authorized={authorized}
            contentStyle={authorized ? null : { borderRadius: 0 }}
            isMenuMobile={true}
            noneJobseekerContent={
              <CardTitle>
                <TitleNoProfile>Hồ sơ xin việc</TitleNoProfile>
                <Link
                  href={`${Resources.pages.createJobseeker}?is_reader=true`}
                  passHref
                >
                  <img
                    src="/icons/plus-blue.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <span>Tạo hồ sơ mới</span>
                </Link>
                <NoProfile>
                  Bạn hiện chưa có hồ sơ - Tạo ngay hồ sơ để &ldquo;săn&rdquo;
                  việc xịn
                </NoProfile>
              </CardTitle>
            }
          />
        </>
      )}

      {/* <Button variant={'solidGreen'} onClick={onClickSwitch}>
        <span>Đăng tin / Tìm ứng viên</span>
        <img alt="switch" src="/icons/menus/switch.svg" />
      </Button> */}
    </JobseekerWrapper>
  );
};

const PersonalMenu = ({
  authorized,
  menuConfig,
  config,
  authType,
  isSidebar,
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <GroupMenu
        data={menuConfig?.utilities_jobseeker || []}
        title="Tiện ích"
        suffixIcon="/icons/arrow-right.svg"
        icon_title="/icons/menus/utilities.svg"
        authorized={authorized}
        authType={authType}
        isSidebar={isSidebar}
        config={config}
      />

      <GroupMenu
        data={menuConfig?.personal_jobseeker || []}
        title="Cá nhân"
        icon_title="/icons/menus/personal.svg"
        suffixIcon="/icons/arrow-right.svg"
        authorized={authorized}
        authType={authType}
        config={config}
        isSidebar={isSidebar}
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />
    </div>
  );
};

PersonalMenu.defaultProps = {
  menuConfig: {}
};

export default PersonalMenu;
