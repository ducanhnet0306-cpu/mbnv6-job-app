import { Resources } from '@/resources';
import {
  Avatar,
  CardTitle,
  JobseekerHeader,
  JobseekerWrapper,
  MenuGroup,
  NoProfile,
  PersonalButtons,
  PersonalInfoDefaultWapper
} from './style';
import { JobseekerBox } from '@/components/jobseeker-box';
import { useAppContext } from '@/context';

export const JobseekerCard = ({
  authorized,
  self,
  jobConfig,
  citiesConfig
}) => {
  const {
    state: {
      user: { jobseeker }
    }
  } = useAppContext();

  const avatar = self?.image_url || Resources.images.defaultAvatar;

  return (
    <JobseekerWrapper auth={authorized}>
      {authorized && (
        <JobseekerHeader>
          <Avatar src={avatar} alt="avatar" />
          <span className="full-name">{self?.full_name || self?.phone}</span>
        </JobseekerHeader>
      )}

      <JobseekerBox
        self={self}
        jobseeker={jobseeker}
        jobConfig={jobConfig}
        citiesConfig={citiesConfig}
        authorized={authorized}
        contentStyle={authorized ? null : { borderRadius: 0 }}
        noneJobseekerContent={
          <>
            <CardTitle>
              <h2 className="title">Hồ sơ của tôi</h2>
              <span className="view-button" />
            </CardTitle>
            <NoProfile>Bạn chưa có hồ sơ - Tạo ngay</NoProfile>
          </>
        }
        unauthorizedContent={
          <PersonalInfoDefaultWapper>
            <img
              width={80}
              height={80}
              alt="avatar"
              src={Resources.images.defaultAvatar}
            />
            <PersonalButtons />
          </PersonalInfoDefaultWapper>
        }
      />
    </JobseekerWrapper>
  );
};

const PersonalMenu = ({ authorized, self, menuConfig, config }) => {
  return (
    <div>
      <MenuGroup
        items={menuConfig.utilities}
        self={self}
        title="Tiện ích"
        authorized={authorized}
        config={config}
      />
      <MenuGroup
        items={menuConfig.mbpay_wallet}
        self={self}
        title="Ví MBPay+"
        authorized={authorized}
        config={config}
      />
      <MenuGroup
        items={menuConfig.personal}
        self={self}
        title="Cá nhân"
        authorized={authorized}
        config={config}
      />
    </div>
  );
};

PersonalMenu.defaultProps = {
  menuConfig: {}
};

export default PersonalMenu;
