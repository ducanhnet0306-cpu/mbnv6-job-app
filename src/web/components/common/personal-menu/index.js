import { Resources } from '@/resources';
import {
  Avatar,
  JobseekerHeader,
  JobseekerWrapper,
  MenuGroup,
  PersonalButtons,
  PersonalInfoDefaultWapper
} from './style';
import { useEffect, useState } from 'react';
import { jobseekerServices } from '@/services';
import { JobseekerBox } from '@/components/jobseeker-box';

export const JobseekerCard = ({
  authorized,
  self,
  jobConfig,
  citiesConfig
}) => {
  const [jobseeker, setJobseeker] = useState(null);

  useEffect(() => {
    if (authorized) {
      getJobseeker();
    }
  }, [authorized]);

  const getJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
    }
  };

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
