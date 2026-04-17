import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import { TabItem, TabWrapper } from '../header/header-top/header-nav/style';
import { useState } from 'react';
import GroupMenu from '@/components/common/group-menu';
import { useRouter } from 'next/navigation';
import { jobConst, Resources, toolConst } from '@/resources';
import LoginPopup from '@/components/common/login-popup';
import { Button } from '@/components/common/form';
import { classifiedServices } from '@/services';
import { toast } from 'react-toastify';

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

  const onPosting = async () => {
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(Resources.pages.postingFlow);
      return;
    }
    const resp = await classifiedServices.postingCheckBlock({ site_id: 3 });

    if (resp.success) {
      router.push(Resources.pages.postingFlow);
    } else {
      toast.error(resp.error?.message || Resources.generalError);
    }
  };

  const renderTool = () => (
    <>
      <GroupMenu
        data={jobConst}
        title="Việc làm"
        icon_title="/icons/menus/job.svg"
        authorized={authorized}
        authType={authType}
        isOpenNewTab={true}
        config={config}
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />
      <GroupMenu
        data={toolConst}
        title="Công cụ"
        icon_title="/icons/menus/tool.svg"
        authorized={authorized}
        authType={authType}
        isOpenNewTab={true}
        config={config}
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />
    </>
  );

  return (
    <div>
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
      {tab === 'tab1' ? (
        <div className="scroll">
          {authorized ? (
            <>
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
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  marginTop: '4px'
                }}
              >
                {renderTool()}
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
            </>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                marginTop: '4px'
              }}
            >
              {renderTool()}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}
              >
                <Button
                  variant={'solidBlue'}
                  onClick={onCreateJobseeker}
                  style={{ margin: '20px 16px 0', width: 'calc(100% - 32px)' }}
                >
                  <span>Tạo hồ sơ miễn phí</span>
                </Button>

                <Button
                  variant={'ghostBlueColor'}
                  onClick={onLogin}
                  style={{ margin: '0 16px', width: 'calc(100% - 32px)' }}
                >
                  <span>Đăng nhập</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            marginTop: '4px'
          }}
        >
          <GroupMenu
            data={menuConfig.utilities_employer}
            title="Tiện ích"
            icon_title="/icons/menus/utilities.svg"
            authorized={authorized}
            authType={authType}
            isOpenNewTab={true}
            config={config}
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
          />

          {authorized && (
            <GroupMenu
              data={menuConfig.wallet_utilities}
              title="Tiện ích ví"
              icon_title="/icons/menus/wallet.svg"
              authorized={authorized}
              authType={authType}
              isOpenNewTab={true}
              config={config}
            />
          )}

          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <Button
              variant={'solidBlue'}
              onClick={onPosting}
              style={{ margin: '20px 16px 0', width: 'calc(100% - 32px)' }}
            >
              <span>Đăng tuyển miễn phí</span>
            </Button>

            {!authorized && (
              <Button
                variant={'ghostBlueColor'}
                onClick={onLogin}
                style={{ margin: '0 16px', width: 'calc(100% - 32px)' }}
              >
                <span>Đăng nhập</span>
              </Button>
            )}
          </div>
        </div>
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
