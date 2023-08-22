import { useState, useEffect } from 'react';
import {
  PersonalAvatar,
  PersonalInfoWapper,
  PersonalDetail,
  PersonalMenu,
  PersonalWrapper,
  PersonalHeading,
  PersonalMenuItem,
  PersonalAvatarDefault,
  PersonalInfoDefaultWapper,
  PersonalButtons,
  AccountManageWrapper,
  SocialWrapper
} from './style';
import {
  HeaderTopWrapper,
  Logo
} from 'components/layout/header/header-top/style';
// import AccountLogout from 'components/account/account-logout';
import { bodyOverflow } from 'utils/common';
import { Resources } from 'resources';

const PersonalMobile = ({
  showPersonal,
  setShowPersonal,
  menuSub,
  authorized,
  self,
  loginInfo
}) => {
  const [isActiveLogout, setIsActiveLogout] = useState(false);
  const [useLogout, setUseLogout] = useState(false);

  useEffect(() => {
    if (authorized) {
      setUseLogout(true);
    }
  }, [authorized]);

  useEffect(() => {
    setTimeout(() => {
      if (isActiveLogout || showPersonal) {
        bodyOverflow(true);
      } else {
        bodyOverflow(false);
      }
    }, 500);
  }, [isActiveLogout, showPersonal]);

  const menuSubDefault = menuSub.filter(item => {
    if (item.is_anonymous) {
      return item;
    }
  });

  const personalDefaultMenuItem = menuSubDefault.map(item => {
    return <PersonalMenuItem key={item.id} menu={item} self={self} />;
  });

  const personalMenuItem = menuSub.map(item => {
    return (
      <PersonalMenuItem
        key={item.id}
        menu={item}
        setIsActiveLogout={setIsActiveLogout}
        self={self}
      />
    );
  });
  return (
    <PersonalWrapper showPersonal={showPersonal}>
      <HeaderTopWrapper
        onClick={() => {
          setShowPersonal(false);
        }}
      >
        <Logo />
      </HeaderTopWrapper>
      {authorized ? (
        <>
          <PersonalInfoWapper>
            <PersonalHeading>
              {self.image_url ? (
                <PersonalAvatar>
                  <img src={self.image_url} alt="" />
                </PersonalAvatar>
              ) : (
                <PersonalAvatarDefault />
              )}
              <PersonalDetail>
                <h6>{self.full_name}</h6>
                {loginInfo.default_phone ? (
                  <p>{loginInfo.default_phone}</p>
                ) : null}
                {/* <p>Tham gia từ 07/2021</p> */}
              </PersonalDetail>
            </PersonalHeading>
            <div>
              {self.manage_by > 0 && (
                <AccountManageWrapper>
                  <h5>Nhân viên chăm sóc</h5>
                  <p>{self.manage_name}</p>
                  <SocialWrapper>
                    {self.manage_mobile && (
                      <a className="social-wrapper">
                        <img
                          src={Resources.icon.phoneBlue}
                          alt=""
                          className="small"
                        />
                        <span>{self.manage_mobile}</span>
                      </a>
                    )}
                    {self.manage_mobile && self.manage_zalo && '-'}
                    {self.manage_zalo && (
                      <a className="social-wrapper">
                        <img src={Resources.icon.zalo} alt="" />
                        <span>{self.manage_zalo}</span>
                      </a>
                    )}
                  </SocialWrapper>
                </AccountManageWrapper>
              )}
            </div>
          </PersonalInfoWapper>
          <PersonalMenu>{personalMenuItem}</PersonalMenu>
          {/* {(useLogout && isActiveLogout) &&
            <AccountLogout
              isActive={isActiveLogout}
              setActive={setIsActiveLogout}
            />
          } */}
        </>
      ) : (
        <>
          <PersonalInfoDefaultWapper>
            <PersonalAvatarDefault />
            <PersonalButtons />
          </PersonalInfoDefaultWapper>
          <PersonalMenu>{personalDefaultMenuItem}</PersonalMenu>
        </>
      )}
    </PersonalWrapper>
  );
};

export default PersonalMobile;
