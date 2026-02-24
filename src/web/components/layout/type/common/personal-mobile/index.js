import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import { TabItem, TabWrapper } from '../header/header-top/header-nav/style';
import { useState } from 'react';
import GroupMenu from '@/components/common/group-menu';
import { BadgeHot, ShowTitle, TitleBottom } from './style';
import { useRouter } from 'next/navigation';
import { Resources } from '@/resources';
import LoginPopup from '@/components/common/login-popup';

const PersonalMobile = ({
  menuConfig,
  authorized,
  self,
  config,
  jobConfig,
  citiesConfig,
  authType
}) => {
  const router = useRouter();

  const [tab, setTab] = useState('tab1');
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');

  const onSwitchTab = tab => {
    setTab(tab);
  };

  const redirectToEmployer = () => {
    router.push(Resources.pages.promo);
  };

  return (
    <div>
      {authorized ? (
        <TabWrapper>
          <TabItem
            tabIndex="0"
            onClick={() => onSwitchTab('tab1')}
            className={tab === 'tab1' && 'active'}
          >
            Ứng viên
          </TabItem>
          <TabItem
            tabIndex="0"
            onClick={() => onSwitchTab('tab2')}
            className={tab === 'tab2' && 'active'}
          >
            Nhà tuyển dụng
          </TabItem>
          {/* {self?.has_deposit_reward && <BadgeHot>HOT</BadgeHot>} */}
        </TabWrapper>
      ) : (
        <ShowTitle>
          Đăng nhập trải nghiệm các tính năng của Vieclam.net
        </ShowTitle>
      )}
      {tab === 'tab1' ? (
        <div className="scroll">
          <JobseekerCard
            self={self}
            authorized={authorized}
            jobConfig={jobConfig}
            citiesConfig={citiesConfig}
            isMenu={true}
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
          />

          <PersonalMenu
            self={self}
            authorized={authorized}
            menuConfig={menuConfig}
            config={config}
            authType={authType}
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
          />
        </div>
      ) : (
        <>
          <GroupMenu
            data={menuConfig.utilities_employer}
            title="Tiện ích tuyển dụng"
            authorized={authorized}
            authType={authType}
            isOpenNewTab={true}
            config={config}
          />

          <GroupMenu
            data={menuConfig.wallet_utilities}
            title="Tiện ích ví"
            authorized={authorized}
            authType={authType}
            isOpenNewTab={true}
            config={config}
          />
        </>
      )}

      {!authorized && (
        <TitleBottom>
          <span className="title">Bạn là nhà tuyển dụng?</span>{' '}
          <span className="link" onClick={redirectToEmployer}>
            Đăng tin ngay
          </span>
        </TitleBottom>
      )}

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}
    </div>
  );
};

export default PersonalMobile;
