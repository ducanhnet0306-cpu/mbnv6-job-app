import { useState } from "react";
import PersonalMobile from "./personal-mobile";
import {
  MenuMobileWrapper,
  MenuMobileListWrapper,
  MenuMobileItem
} from "./style";
import { useAppContext } from "context";

const listPosition = {
  home: {
    active: "-462px -198px",
    unactive: "-462px -242px"
  },
  notify: {
    active: "-506px -198px",
    unactive: "-506px -242px"
  },
  manage_listing: {
    active: "-550px -198px",
    unactive: "-550px -242px"
  },
  personal: {
    active: "-593px -197px",
    unactive: "-593px -241px"
  }
};
const HeaderMobile = () => {
  const {
    state: {
      authorize: { authorized, self, loginInfo },
      config: { menuBottom, menuPersonal },
      layoutConfig
    }
  } = useAppContext();

  if (!layoutConfig.mobile.header.mobile) return <></>;

  const [showPersonal, setShowPersonal] = useState(false);
  const [active, setActive] = useState("home");

  return (
    <MenuMobileWrapper layoutConfig={layoutConfig}>
      <MenuMobileListWrapper>
        {menuBottom.map(item => (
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
          menuSub={menuPersonal}
          authorized={authorized}
          self={self}
          loginInfo={loginInfo}
        />
      )}
    </MenuMobileWrapper>
  );
};

export default HeaderMobile;
