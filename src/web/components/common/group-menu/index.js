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
  setReturnUrl
}) => {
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
          setOpenLogin={setOpenLogin}
          setStep={setStep}
          setReturnUrl={setReturnUrl}
        />
      ))}
    </GroupMenuWrapper>
  );
};

export default GroupMenu;
