import { useState } from 'react';
import PersonalMobile from './personal-mobile';
import {
  MenuMobileWrapper,
  MenuMobileListWrapper,
  MenuMobileItem
} from './style';
import { useAppContext } from 'context';

const HeaderMobile = ({ menuConfig, config }) => {
  const { menu_bottom } = menuConfig;

  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  const [showPersonal, setShowPersonal] = useState(false);
  const [active, setActive] = useState('home');

  if (!config.mobile.header.mobile) return <></>;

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
        />
      )}
    </MenuMobileWrapper>
  );
};

HeaderMobile.defaultProps = {
  menuConfig: { menu_bottom: [] }
};

export default HeaderMobile;
