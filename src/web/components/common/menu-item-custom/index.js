import React from 'react';
import { MenuItem, MenuItemTitle, MenuItemWrapper } from './style';

const MenuItemCustom = ({
  data,
  title,
  suffixIcon,
  isOpenNewTab = false,
  authorized,
  authType,
  isSidebar = false
}) => {
  return (
    <MenuItemWrapper>
      {authorized && (
        <MenuItemTitle isSidebar={isSidebar}>{title}</MenuItemTitle>
      )}

      {data.map(item => (
        <MenuItem
          key={item.id}
          item={item}
          suffixIcon={suffixIcon}
          prefixIcon={item.icon_url}
          isOpenNewTab={isOpenNewTab}
          authorized={authorized}
          authType={authType}
          isSidebar={isSidebar}
        />
      ))}
    </MenuItemWrapper>
  );
};

export default MenuItemCustom;
