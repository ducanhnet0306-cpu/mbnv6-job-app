import { useEffect, useState } from 'react';
import {
  MenuMobileWrapper,
  MenuMobileListWrapper,
  MenuMobileItem
} from './style';
import { useAppContext } from 'context';
import { commonServices, jobServices, locationServices } from '@/services';
import { Constant } from '@/resources';
import { userAction } from '@/context/actions/user-action';

const HeaderMobile = ({ menuConfig, config }) => {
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

  if (!config.mobile.header.mobile) return <></>;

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

  return (
    <MenuMobileWrapper config={config}>
      <MenuMobileListWrapper>
        {menu_bottom.map(item => (
          <MenuMobileItem
            key={item.id}
            item={item}
            authType={authType}
            badgeCount={getBadge(item)}
          />
        ))}
      </MenuMobileListWrapper>
    </MenuMobileWrapper>
  );
};

HeaderMobile.defaultProps = {
  menuConfig: { menu_bottom: [] }
};

export default HeaderMobile;
