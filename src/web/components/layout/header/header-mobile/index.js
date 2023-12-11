import { useEffect, useState } from 'react';
import PersonalMobile from './personal-mobile';
import {
  MenuMobileWrapper,
  MenuMobileListWrapper,
  MenuMobileItem
} from './style';
import { useAppContext } from 'context';
import { commonServices, locationServices } from '@/services';

const HeaderMobile = ({ menuConfig, config }) => {
  const { menu_bottom } = menuConfig;

  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  const [showPersonal, setShowPersonal] = useState(false);
  const [active, setActive] = useState('home');
  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});

  //** Effects */
  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }

    if (Object.keys(citiesConfig).length == 0) {
      getCitiesConfig();
    }
  }, []);

  //** Functions */
  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const getCitiesConfig = async () => {
    const resp = await locationServices.getCities();
    if (resp.success) {
      setCitiesConfig(resp.data);
    }
  };

  if (!config.mobile.header.mobile) return <></>;

  console.log('menu_bottom', menu_bottom);

  return (
    <MenuMobileWrapper config={config}>
      <MenuMobileListWrapper>
        {menu_bottom.map(item => (
          <MenuMobileItem
            key={item.id}
            item={item}
            active={active}
            setActive={setActive}
            setShowPersonal={setShowPersonal}
          />
        ))}
      </MenuMobileListWrapper>

      {showPersonal && (
        <PersonalMobile
          showPersonal={showPersonal}
          setShowPersonal={setShowPersonal}
          menuConfig={menuConfig}
          authorized={authorized}
          self={self}
          config={config}
          jobConfig={jobConfig}
          citiesConfig={citiesConfig}
        />
      )}
    </MenuMobileWrapper>
  );
};

HeaderMobile.defaultProps = {
  menuConfig: { menu_bottom: [] }
};

export default HeaderMobile;
