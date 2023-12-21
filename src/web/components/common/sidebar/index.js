import React, { useEffect, useState } from 'react';
import {
  AccountName,
  ButtonClassified,
  LineDot,
  SidebarFlex,
  SidebarWrapper
} from './style';
import Utilities from './utilities';
import MBPayWallet from './mbpay';
import { userServices } from '@/services';
import Personal from './personal';
import { Resources } from '@/resources';
import { useRouter } from 'next/navigation';

const Sidebar = ({
  data,
  authorized,
  menuConfig,
  displayPC,
  displayMobile
}) => {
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

  return (
    <SidebarWrapper displayMobile={displayMobile} displayPC={displayPC}>
      <SidebarFlex>
        <AccountName>
          <img src={data?.image_url} width={40} height={40} />
          <span className="full-name">{data?.full_name}</span>
        </AccountName>

        <LineDot />

        <a href={Resources.mbnPages.addPost} target="_blank">
          <ButtonClassified>
            <img
              src="/icons/classified-icon-white.svg"
              width={24}
              height={24}
            />
            <span className="title">Đăng tin</span>
          </ButtonClassified>
        </a>

        <LineDot />

        <Utilities data={menuConfig.utilities} />

        <MBPayWallet
          data={menuConfig.mbpay_wallet}
          account={account}
          authorized={authorized}
        />

        <Personal data={menuConfig.personal_employer} />
      </SidebarFlex>
    </SidebarWrapper>
  );
};

export default Sidebar;
