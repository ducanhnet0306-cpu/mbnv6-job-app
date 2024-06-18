import React from 'react';
import { MenuItem, MenuItemTitle, MenuItemWrapper } from './style';
import { Resources } from '@/resources';

const MenuItemCustom = ({
  data,
  title,
  suffixIcon,
  isOpenNewTab = false,
  authorized,
  authType
}) => {
  return (
    <MenuItemWrapper>
      <MenuItemTitle>{title}</MenuItemTitle>

      {data.map(item => (
        <MenuItem
          item={item}
          suffixIcon={suffixIcon}
          prefixIcon={item.icon_url}
          isOpenNewTab={isOpenNewTab}
          authorized={authorized}
          authType={authType}
        />
      ))}
    </MenuItemWrapper>
  );
};

export default MenuItemCustom;
