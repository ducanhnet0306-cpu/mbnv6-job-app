import { useEffect, useState } from 'react';
import {
  MenuMobileWrapper,
  MenuMobileListWrapper,
  MenuMobileItem
} from './style';
import { useAppContext } from 'context';
import { commonServices, inboxServices, locationServices } from '@/services';
import { Constant, Resources } from '@/resources';
import { useRouter } from 'next/router';
import { toastUnimplementFeature } from '@/utils/common';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

const MenuBottom = ({ menuConfig, config }) => {
  const router = useRouter();

  const { menu_bottom } = menuConfig;

  const {
    state: {
      user: { authorized, authType },
      chat: { notification }
    }
  } = useAppContext();

  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});
  const [totalNotifyAuthorized, setTotalNotifyAuthorized] = useState(0);
  const [totalNotifyUnAuthorized, setTotalNotifyUnAuthorized] = useState(0);

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }

    if (Object.keys(citiesConfig).length == 0) {
      getCitiesConfig();
    }
  }, []);

  useEffect(() => {
    if (authorized) {
      getUnreadInboxesAuthorized();
    } else {
      getUnreadInboxesUnAuthorized();
    }
  }, [authorized]);

  const getUnreadInboxesAuthorized = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();
    if (resp.success) {
      setTotalNotifyAuthorized(resp.data.total_unreads);
    }
  };

  const getUnreadInboxesUnAuthorized = async () => {
    const resp = await inboxServices.getLatestPublicInboxes();
    if (resp.success) {
      setTotalNotifyUnAuthorized(resp.data.total);
    }
  };

  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const getCitiesConfig = async () => {
    const resp = await locationServices.getCities();
    if (resp.success) {
      setCitiesConfig(resp.data);
    }
  };

  const getBadge = item => {
    switch (item.code) {
      case Constant.menu.code.chat:
        return notification;

      case Constant.menu.code.notify:
        return authorized ? totalNotifyAuthorized : totalNotifyUnAuthorized;

      default:
        return null;
    }
  };

  const onClickMenuItem = item => {
    if (item.code === Constant.menu.code.chat && !allowChat) {
      toastUnimplementFeature();
      return;
    }

    if (item.is_auth && item.is_anonymous === false && !authorized) {
      router.push(Resources.mbnPages.login(item.url));
    } else {
      if (item.action === Constant.menu.action.chat) {
        window.open(Resources.pages.chat(), '_blank');
      } else {
        router.push(item.url);
      }
    }
  };

  if (!config.mobile.header.mobile) return <></>;

  return (
    <MenuMobileWrapper config={config}>
      <MenuMobileListWrapper>
        {menu_bottom.map(item => (
          <MenuMobileItem
            key={item.id}
            item={item}
            authType={authType}
            badgeCount={getBadge(item)}
            onClickMenuItem={onClickMenuItem}
          />
        ))}
      </MenuMobileListWrapper>
    </MenuMobileWrapper>
  );
};

MenuBottom.defaultProps = {
  menuConfig: { menu_bottom: [] }
};

export default MenuBottom;
