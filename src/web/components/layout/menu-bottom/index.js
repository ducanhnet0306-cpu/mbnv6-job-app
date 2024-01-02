import { useEffect, useState } from 'react';
import {
  MenuMobileWrapper,
  MenuMobileListWrapper,
  MenuMobileItem
} from './style';
import { useAppContext } from 'context';
import { commonServices, jobServices, locationServices } from '@/services';
import { Constant, Resources } from '@/resources';
import { userAction } from '@/context/actions/user-action';
import { useRouter } from 'next/router';
import { toastUnimplementFeature } from '@/utils/common';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

const MenuBottom = ({ menuConfig, config }) => {
  const router = useRouter();

  const { menu_bottom } = menuConfig;

  const {
    state: {
      user: { authorized, authType, unread },
      chat: { notification }
    },
    dispatch
  } = useAppContext();

  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});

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
      getUnreads();
    }
  }, [authorized]);

  const getUnreads = async () => {
    const resp = await jobServices.getUnread();
    if (resp.success) {
      dispatch({
        type: userAction.SET_UNREAD,
        payload: { data: resp.data.total }
      });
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
        return unread;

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
