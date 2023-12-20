import { useRouter } from 'next/navigation';
import React from 'react';
import {
  SidebarItemWrapper,
  SidebarItemsContent,
  SidebarItemsTitle,
  SidebarItemsWrapper
} from '../style';
import { Constant } from '@/resources';

const Personal = ({ data }) => {
  const router = useRouter();
  return (
    <SidebarItemsWrapper>
      <SidebarItemsTitle>Cá nhân</SidebarItemsTitle>
      <SidebarItemsContent>
        {data.map(item => (
          <SidebarItemWrapper
            isLogout={item.action === Constant.menu.action.signOut}
            onClick={() => router.push(item.url)}
          >
            <img src={item.icon_url} width={24} height={24} />
            <span className="content">{item.name}</span>
          </SidebarItemWrapper>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default Personal;
