import React from 'react';
import { MenuItem, MenuItemTitle, GroupMenuWrapper } from './style';

const GroupMenu = ({
  data,
  title,
  suffixIcon,
  isOpenNewTab = false,
  authorized,
  authType,
  isSidebar = false,
  config
}) => {
  console.log('data', data);

  return (
    <GroupMenuWrapper>
      {authorized && (
        <MenuItemTitle isSidebar={isSidebar}>{title}</MenuItemTitle>
      )}

      {data?.map(item => (
        <MenuItem
          key={item.id}
          item={item}
          suffixIcon={suffixIcon}
          prefixIcon={item.icon_url}
          isOpenNewTab={isOpenNewTab}
          authorized={authorized}
          authType={authType}
          isSidebar={isSidebar}
          config={config}
        />
      ))}
    </GroupMenuWrapper>
  );
};

export default GroupMenu;
