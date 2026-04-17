import {
  SidebarItemWrapper,
  SidebarItemsContent,
  SidebarItemsTitle,
  SidebarItemsWrapper
} from '../style';
import { Constant, Resources } from '@/resources';
import { storage } from '@/browser/storage';
import { userServices } from '@/services';
import { usePathname } from 'next/navigation';
import { Fragment } from 'react';
import { LineHR } from '@/components/common';

const Personal = ({ data, onClickMenuItem, authorized }) => {
  const pathname = usePathname();
  const onLogout = async () => {
    await userServices.logout();
    storage.removeCache(Constant.storageKey.token);
    storage.removeCache(Constant.storageKey.posting);
    storage.removeCache(Constant.storageKey.manage_business);

    // Sidebar của employer, và employer k có homepage nên redirect về /candidates.
    window.location.href = Resources.pages.candidates;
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
      <SidebarItemsTitle>
        <img src={'/icons/menus/personal.svg'} height={24} width={24} alt="" />
        <span>Cá nhân</span>
      </SidebarItemsTitle>
      <SidebarItemsContent>
        {data?.map(item => (
          <SidebarItemWrapper
            key={item.id}
            isLogout={item.action === Constant.menu.action.signOut}
            isAuthorized={authorized}
            onClick={() => onClickItem(item)}
            isActive={item?.url && pathname.startsWith(item.url)}
          >
            <span className="content">{item.name}</span>
          </SidebarItemWrapper>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default Personal;
