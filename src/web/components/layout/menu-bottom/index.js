import {
  MenuMobileWrapper,
  MenuMobileListWrapper,
  MenuMobileItem
} from './style';
import { useAppContext } from 'context';
import { Constant, Resources } from '@/resources';
import { useRouter } from 'next/router';
import { toastUnimplementFeature } from '@/utils/common';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

const MenuBottom = ({ menuConfig, config }) => {
  const router = useRouter();

  const { menu_bottom = [] } = menuConfig;

  const {
    state: {
      user: { authorized, authType, unreadInbox },
      chat: { notification }
    }
  } = useAppContext();

  const getBadge = item => {
    switch (item.code) {
      case Constant.menu.code.chat:
        return notification;

      case Constant.menu.code.notify:
        return unreadInbox;

      default:
        return null;
    }
  };

  const onClickMenuItem = item => {
    if (item.code === Constant.menu.code.chat && !allowChat) {
      toastUnimplementFeature();
      return;
    }

    if (item.is_anonymous === false && !authorized) {
      router.push(Resources.mbnPages.login(item.url));
    } else {
      if (item.action === Constant.menu.action.chat) {
        window.open(Resources.pages.chat(), '_blank');
      } else if (item.code === Constant.menu.code.employer) {
        window.open(item.url, '_blank');
      } else {
        router.push(item.url);
      }
    }
  };

  if (!config.mobile.header.mobile) return <></>;

  return (
    // <MenuMobileWrapper config={config}>
    //   <MenuMobileListWrapper>
    //     {menu_bottom.map(item => (
    //       <MenuMobileItem
    //         key={item.id}
    //         item={item}
    //         authType={authType}
    //         badgeCount={getBadge(item)}
    //         onClickMenuItem={onClickMenuItem}
    //       />
    //     ))}
    //   </MenuMobileListWrapper>
    // </MenuMobileWrapper>
    <></>
  );
};

MenuBottom.defaultProps = {
  menuConfig: { menu_bottom: [] }
};

export default MenuBottom;
