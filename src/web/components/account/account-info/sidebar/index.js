import React, { Fragment, useEffect, useState } from 'react';
import {
  AccountInfoContentLeft,
  AccountInfoDetailMenuItem,
  AccountInfoDetailMenuWrapper,
  AccountInfoDetailProfile,
  AccountManageWrapper,
  SocialWrapper
} from './style';
import { commonServices } from '@/services';

const AccountInfoSidebar = props => {
  const { data, displayPC, displayMobile } = props;
  const [isActiveLogout, setIsActiveLogout] = useState(false);
  const [menuPersonal, setMenuPersonal] = useState([]);

  useEffect(() => {
    getMenuConfig();
  }, []);

  const getMenuConfig = async () => {
    const resp = await commonServices.getMenuConfig();
    if (resp.success) {
      setMenuPersonal(resp.data.menu_personal);
    }
  };

  const accountInfoDetailMenuItem = menuPersonal.map(item => {
    return (
      <Fragment key={item.id}>
        {item.auth_type == '' || item.auth_type == self.auth_type ? (
          <AccountInfoDetailMenuItem
            key={item.id}
            menu={item}
            setIsActiveLogout={setIsActiveLogout}
          />
        ) : null}
      </Fragment>
    );
  });
  return (
    <>
      <AccountInfoContentLeft
        displayPC={displayPC}
        displayMobile={displayMobile}
      >
        <div className="wrapper">
          <AccountInfoDetailProfile data={data} />
          <AccountInfoDetailMenuWrapper>
            {accountInfoDetailMenuItem}
          </AccountInfoDetailMenuWrapper>

          {data?.manage_by > 0 && (
            <AccountManageWrapper>
              <h5>Nhân viên chăm sóc: </h5>
              <h6>{data.manage_name}</h6>
              <SocialWrapper>
                {data.manage_mobile && (
                  <a
                    className="social-wrapper"
                    href={'tel:' + data.manage_mobile}
                  >
                    <img src={'/icons/phone.svg'} alt="" className="small" />
                    <span>{data.manage_mobile}</span>
                  </a>
                )}
                {data.manage_zalo && (
                  <a
                    className="social-wrapper"
                    href={'https://zalo.me/' + data.manage_zalo}
                  >
                    <img src={'/images/zalo.png'} alt="" />
                    <span>{data.manage_zalo}</span>
                  </a>
                )}
              </SocialWrapper>
            </AccountManageWrapper>
          )}
        </div>
      </AccountInfoContentLeft>
    </>
  );
};

export default AccountInfoSidebar;
