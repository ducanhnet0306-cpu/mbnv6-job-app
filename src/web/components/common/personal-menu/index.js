import { Resources } from '@/resources';
import {
  JobseekerInfo,
  MenuGroup,
  PersonalButtons,
  PersonalInfoDefaultWapper
} from './style';

const PersonalMenu = ({ authorized, self, jobseeker, menuConfig }) => {
  return (
    <div>
      {authorized ? (
        <JobseekerInfo self={self} jobseeker={jobseeker} />
      ) : (
        <>
          <PersonalInfoDefaultWapper>
            <img
              width={80}
              height={80}
              alt="avatar"
              src={Resources.images.defaultAvatar}
            />
            <PersonalButtons />
          </PersonalInfoDefaultWapper>
        </>
      )}

      <MenuGroup
        items={menuConfig.utilities}
        self={self}
        title="Tiện ích"
        authorized={authorized}
      />
      <MenuGroup
        items={menuConfig.mbpay_wallet}
        self={self}
        title="Ví MBPay+"
        authorized={authorized}
      />
      <MenuGroup
        items={menuConfig.personal}
        self={self}
        title="Cá nhân"
        authorized={authorized}
      />
    </div>
  );
};

PersonalMenu.defaultProps = {
  menuConfig: {}
};

export default PersonalMenu;
