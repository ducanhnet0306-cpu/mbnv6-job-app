import React, { useEffect, useState } from 'react';
import {
  AccountName,
  ButtonClassified,
  LineDot,
  SidebarFlex,
  SidebarWrapper,
  WelcomeContent
} from './style';
import Utilities from './utilities';
import MBPayWallet from './mbpay';
import { userServices } from '@/services';
import Personal from './personal';
import { Resources } from '@/resources';
import { MBN_VLN_MAPPINGS } from '@/utils/common';
import { useRouter } from 'next/router';

const Sidebar = ({ data, authorized, menuConfig }) => {
  const router = useRouter();

  const [account, setAccount] = useState({});

  useEffect(() => {
    if (authorized) {
      getAccount();
    }
  }, [authorized]);

  const getAccount = async () => {
    const resp = await userServices.getAccount();
    if (resp.success) {
      setAccount(resp.data);
    }
  };

  const onClickMenuItem = item => {
    if (item.is_auth && item.is_anonymous === false && !authorized) {
      router.push(Resources.mbnPages.login(router.asPath));
    } else {
      if (Object.keys(MBN_VLN_MAPPINGS).includes(item.code)) {
        const mbnUrl = MBN_VLN_MAPPINGS[item.code];
        if (typeof mbnUrl === 'function') {
          const url = mbnUrl({
            returnUrl: `${Resources.url.rootUrl}${router.asPath}`
          });
          router.push(url);
        } else {
          router.push(mbnUrl);
        }

        return;
      }

      router.push(item.url);
    }
  };

  const onAddPosting = () => {
    if (authorized) {
      router.push(Resources.mbnPages.addPost);
    } else {
      router.push(Resources.mbnPages.login(router.asPath));
    }
  };

  const avatar = data?.image_url || Resources.images.defaultAvatar;

  return (
    <SidebarWrapper>
      <SidebarFlex>
        {authorized ? (
          <AccountName>
            <img src={avatar} width={40} height={40} />
            <span className="full-name">
              {data?.full_name ? data?.full_name : data?.phone}
            </span>
          </AccountName>
        ) : (
          <WelcomeContent>
            <span>Xin chào, Nhà tuyển dụng</span>
          </WelcomeContent>
        )}

        <LineDot />

        <ButtonClassified onClick={onAddPosting}>
          <img src="/icons/classified-icon-white.svg" width={24} height={24} />
          <span className="title">Đăng tin</span>
        </ButtonClassified>

        <LineDot />

        <Utilities
          data={menuConfig?.utilities}
          onClickMenuItem={onClickMenuItem}
        />

        <MBPayWallet
          data={menuConfig?.mbpay_wallet}
          account={account}
          authorized={authorized}
          onClickMenuItem={onClickMenuItem}
        />

        <Personal
          data={menuConfig?.personal_employer}
          onClickMenuItem={onClickMenuItem}
          authorized={authorized}
        />
      </SidebarFlex>
    </SidebarWrapper>
  );
};

export default Sidebar;
