import React from 'react';
import {
  SidebarItemWrapper,
  SidebarItemsContent,
  SidebarItemsTitle,
  SidebarItemsWrapper
} from '../style';
import { useRouter } from 'next/router';

const Utilities = ({ data, onClickMenuItem }) => {
  const router = useRouter();

  return (
    <SidebarItemsWrapper>
      <SidebarItemsTitle>Tiện ích</SidebarItemsTitle>
      <SidebarItemsContent>
        {data?.map(item => (
          <SidebarItemWrapper
            key={item.id}
            onClick={() => onClickMenuItem(item)}
            isActive={router.pathname.startsWith(item.url)}
          >
            <img src={item.icon_url} width={24} height={24} alt="" />
            <span className="content">{item.name}</span>
          </SidebarItemWrapper>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default Utilities;
