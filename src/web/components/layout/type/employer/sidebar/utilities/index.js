import React from 'react';
import {
  SidebarItemWrapper,
  SidebarItemsContent,
  SidebarItemsTitle,
  SidebarItemsWrapper
} from '../style';
import { useRouter } from 'next/router';

const Utilities = ({ data }) => {
  const router = useRouter();

  return (
    <SidebarItemsWrapper>
      <SidebarItemsTitle>Tiện ích</SidebarItemsTitle>
      <SidebarItemsContent>
        {data.map(item => (
          <SidebarItemWrapper
            key={item.id}
            onClick={() => router.push(item.url)}
            isActive={item.url === router.pathname}
          >
            <img src={item.icon_url} width={24} height={24} />
            <span className="content">{item.name}</span>
          </SidebarItemWrapper>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default Utilities;
