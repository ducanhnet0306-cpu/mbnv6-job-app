import { useRouter } from 'next/navigation';
import React from 'react';
import {
  SidebarItemWrapper,
  SidebarItemsContent,
  SidebarItemsTitle,
  SidebarItemsWrapper
} from '../style';

const Utilities = ({ data }) => {
  const router = useRouter();
  return (
    <SidebarItemsWrapper>
      <SidebarItemsTitle>Tiện ích</SidebarItemsTitle>
      <SidebarItemsContent>
        {data.map(item => (
          <SidebarItemWrapper onClick={() => router.push(item.url)}>
            <img src={item.icon_url} width={24} height={24} />
            <span className="content">{item.name}</span>
          </SidebarItemWrapper>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default Utilities;
