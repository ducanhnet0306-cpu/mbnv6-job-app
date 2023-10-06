import { useState } from 'react';
import PersonalMobile from './personal-mobile';
import {
  MenuMobileWrapper,
  MenuMobileListWrapper,
  MenuMobileItem
} from './style';
import { useAppContext } from 'context';

const listPosition = {
  home: {
    active: '-462px -198px',
    unactive: '-462px -242px'
  },
  notify: {
    active: '-506px -198px',
    unactive: '-506px -242px'
  },
  manage_listing: {
    active: '-550px -198px',
    unactive: '-550px -242px'
  },
  personal: {
    active: '-593px -197px',
    unactive: '-593px -241px'
  }
};

const HeaderMobile = ({ menuConfig, config }) => {
  const { menu_bottom, menu_personal } = menuConfig;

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
            authorized={authorized}
            active={active}
            setActive={setActive}
            setShowPersonal={setShowPersonal}
            listPosition={listPosition}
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
