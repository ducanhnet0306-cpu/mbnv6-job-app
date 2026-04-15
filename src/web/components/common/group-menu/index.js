import { Suspense } from 'react';
import { MenuItem, MenuItemTitle, GroupMenuWrapper } from './style';

const GroupMenu = ({
  data,
  title,
  suffixIcon,
  isOpenNewTab = false,
  authorized,
  authType,
  isSidebar = false,
  config,
  setOpenLogin,
  setStep,
  setReturnUrl,
  icon_title
}) => {
  return (
    <GroupMenuWrapper>
      <MenuItemTitle isSidebar={isSidebar}>
        <img src={icon_title} width={24} height={24} alt="" />
        {title}
      </MenuItemTitle>

      <Suspense fallback={null}>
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
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
          />
        ))}
      </Suspense>
    </GroupMenuWrapper>
  );
};

export default GroupMenu;
