import React from 'react';
import {
  SidebarItemWrapper,
  SidebarItemsContent,
  SidebarItemsTitle,
  SidebarItemsWrapper
} from '../style';
import { Constant, Resources } from '@/resources';
import { storage } from '@/browser/storage';
import { userServices } from '@/services';
import { useRouter } from 'next/router';

const Personal = ({ data, onClickMenuItem, authorized }) => {
  const router = useRouter();

  const onLogout = async () => {
    await userServices.logout();
    storage.removeCache(Constant.storageKey.token);
    storage.removeCache(Constant.storageKey.posting);
    storage.removeCache(Constant.storageKey.manage_business);
    storage.removeCache(Constant.storageKey.jobseeker_data);
    // Sidebar của employer, và employer k có homepage nên redirect về /candidates.
    router.push(Resources.mbnPages.logout(Resources.pages.candidates));
  };

  const onClickItem = item => {
    if (item.action === Constant.menu.action.signOut) {
      onLogout();
    } else {
      onClickMenuItem(item);
    }
  };

  return (
    <SidebarItemsWrapper>
      <SidebarItemsTitle>Cá nhân</SidebarItemsTitle>
      <SidebarItemsContent>
        {data?.map(item => (
          <SidebarItemWrapper
            key={item.id}
            isLogout={item.action === Constant.menu.action.signOut}
            isAuthorized={authorized}
            onClick={() => onClickItem(item)}
            isActive={item?.url && router.pathname.startsWith(item.url)}
          >
            <img src={item.icon_url} width={24} height={24} alt="" />
            <span className="content">{item.name}</span>
          </SidebarItemWrapper>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default Personal;
