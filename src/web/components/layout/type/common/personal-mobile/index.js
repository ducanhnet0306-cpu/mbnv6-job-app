import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import { TabItem, TabWrapper } from '../header/header-top/header-nav/style';
import { useState } from 'react';
import GroupMenu from '@/components/common/group-menu';
import { BadgeHot, ShowTitle, TitleBottom } from './style';
import { useRouter } from 'next/navigation';
import { Resources } from '@/resources';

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

  const onSwitchTab = tab => {
    setTab(tab);
  };

  const redirectToEmployer = () => {
    router.push(Resources.mbnPages.login(Resources.pages.employer));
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
          {self?.has_deposit_reward && <BadgeHot>HOT</BadgeHot>}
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
          />

          <PersonalMenu
            self={self}
            authorized={authorized}
            menuConfig={menuConfig}
            config={config}
            authType={authType}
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
    </div>
  );
};

export default PersonalMobile;
