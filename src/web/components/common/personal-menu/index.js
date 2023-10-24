import { Resources } from '@/resources';
import {
  JobseekerInfo,
  MenuGroup,
  PersonalButtons,
  PersonalInfoDefaultWapper
} from './style';
import { useEffect, useState } from 'react';
import { jobseekerServices } from '@/services';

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

  return (
    <div>
      {authorized ? (
        <JobseekerInfo
          self={self}
          jobseeker={jobseeker}
          jobConfig={jobConfig}
          citiesConfig={citiesConfig}
        />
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
    </div>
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
