import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';

const PersonalMobile = ({
  menuConfig,
  authorized,
  self,
  config,
  jobConfig,
  citiesConfig,
  authType
}) => {
  return (
    <div>
      <JobseekerCard
        self={self}
        authorized={authorized}
        jobConfig={jobConfig}
        citiesConfig={citiesConfig}
      />

      <PersonalMenu
        authorized={authorized}
        menuConfig={menuConfig}
        config={config}
        authType={authType}
      />
    </div>
  );
};

export default PersonalMobile;
