'use client';
import { useEffect } from 'react';
import { Constant, Resources } from 'resources';
import { useAppContext, useSocketContext } from '@/context';
import { commonAction } from '@/context/actions/common-action';
import { storage } from '@/browser/storage';
import {
  commonServices,
  inboxServices,
  jobseekerServices,
  userServices
} from '@/services';
import { userAction } from '@/context/actions/user-action';
import { toast } from 'react-toastify';

import { useRouter, useSearchParams } from 'next/navigation';

import CommonLayout from '@/components/layout/type/common';
import EmployerLayout from '@/components/layout/type/employer';
import ChatSupport from '@/components/layout/footer/chat-support';
import { useCommon, UseCommonType } from '@/hooks/use-common';

const LayoutApp = props => {
  const {
    state: {
      user: { authorized },
      common: {
        commonData: { menuConfig, footer }
      }
    },
    dispatch
  } = useAppContext();

  const { config } = props;

  const router = useRouter();

  useCommon(UseCommonType.Cities);
  useCommon(UseCommonType.JobConfig);
  useCommon(UseCommonType.Categories);

  useEffect(() => {
    getFooter();
    getMenuConfig();
  }, []);

  const getFooter = async () => {
    const { success, data } = await commonServices.getFooter();
    if (success) {
      dispatch({ type: commonAction.SET_FOOTER, payload: { ...data } });
    }
  };

  const getMenuConfig = async () => {
    const { success, data } = await commonServices.getMenuConfig();
    if (success) {
      dispatch({ type: commonAction.SET_MENU_CONFIG, payload: { ...data } });
    }
  };

  const searchParams = useSearchParams();
  const { socket } = useSocketContext();

  function handleResize() {
    const size = { width: window.innerWidth, height: window.innerHeight };
    const isMobile = size.width < Constant.layout.width.lg;
    setIsMobile(isMobile);
  }

  const setIsMobile = isMobile =>
    dispatch({ type: commonAction.RESIZE, payload: { isMobile } });

  useEffect(() => {
    const isMobile = window.innerWidth < Constant.layout.width.lg;
    setIsMobile(isMobile);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const key = searchParams.get('key');

    dispatch({ type: userAction.SET_LOADING_AUTHORIZED, payload: {} });

    if (key) {
      checkLogin(key);
    } else if (!authorized) {
      const token = storage.getCache(Constant.storageKey.token);
      if (token) {
        validToken();
      } else {
        actionsIfNotLogin();
      }
    }

    dispatch({ type: userAction.SET_LOADED_AUTHORIZED, payload: {} });
  }, [config.auth]);

  const checkLogin = async tokenKey => {
    const resp = await userServices.getToken({ request_id: tokenKey });
    console.log('resp >>checkLogin', resp);

    if (resp.success && resp.data.token) {
      storage.setCache(Constant.storageKey.token, resp.data.token);
      await validToken();

      toast.success('Đã đăng nhập thành công');
    } else {
      toast.error('Đăng nhập không thành công');
    }

    const url = new URL(decodeURIComponent(window.location.href));
    url.searchParams.delete('key');
    url.searchParams.delete('return_from');
    router.replace(url.toString());
  };

  const validToken = async () => {
    const resp = await userServices.validToken();
    console.log('resp >', resp);

    if (resp && resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
      actionsAfterLoginSuccess(resp.data);
    } else {
      actionsIfNotLogin();
    }
  };

  const actionsIfNotLogin = () => {
    console.log('actionsIfNotLogin >>');

    if (config.auth) {
      const returnUrl = window.location.pathname + window.location.search;
      window.location.href = Resources.mbnPages.login(returnUrl);
    } else {
      getUnreadInboxesUnAuthorized();
      dispatch({ type: userAction.SET_JOBSEEKER, payload: { data: null } });
    }
  };

  const actionsAfterLoginSuccess = self => {
    connectChatSocket(self);
    getJobSeeker();
    getLoginInfo();
    getUnreadInboxesAuthorized();
  };

  const dispatchUnreadInbox = unread => {
    dispatch({ type: userAction.SET_UNREAD_INBOX, payload: { unread } });
  };

  const getUnreadInboxesAuthorized = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();

    if (resp.success) {
      dispatchUnreadInbox(resp.data.total_unreads);

      actionUpdateInbox(resp.data);
      dispatchSetInboxes(resp.data);
    }
  };

  const getLoginInfo = async () => {
    const resp = await userServices.getLoginInfo();
    if (resp.success) {
      dispatch({
        type: userAction.SET_LOGIN_INFO,
        payload: { loginInfo: { ...resp.data } }
      });
    }
  };

  const getUnreadInboxesUnAuthorized = async () => {
    const resp = await inboxServices.getLatestPublicInboxes();
    if (resp.success) {
      dispatchUnreadInbox(resp.data.total);
      const hasNew = resp?.data?.has_new || false;
      dispatch({
        type: userAction.SET_HAS_NEW_INBOX,
        payload: { hasNewInbox: hasNew }
      });
      dispatchSetInboxes(resp.data);
    }
  };

  const actionUpdateInbox = items => {
    const { candidate, common } = items;
    const hasNew = common?.has_new || candidate?.has_new || false;
    dispatch({
      type: userAction.SET_HAS_NEW_INBOX,
      payload: { hasNewInbox: hasNew }
    });
  };

  const connectChatSocket = self => {
    const { user_uid, id } = self;
    socket.emit(Constant.event.join_room, { user_uid, user_id: id });
  };

  const getJobSeeker = async () => {
    dispatch({ type: userAction.SET_LOADING_JOBSEEKER, payload: {} });

    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    } else {
      dispatch({ type: userAction.GET_JOBSEEKER_ERROR, payload: {} });
    }
  };

  const dispatchSetInboxes = data => {
    dispatch({ type: userAction.SET_INBOXES, payload: data });
  };

  const renderLayout = () => {
    switch (config.layout) {
      case Constant.layout.style.common:
        return (
          <CommonLayout
            {...props}
            footer={footer}
            menuConfig={menuConfig || {}}
          />
        );

      case Constant.layout.style.employer:
        return (
          <EmployerLayout
            {...props}
            footer={footer}
            menuConfig={menuConfig || {}}
          />
        );

      default:
        return <>{props.children}</>;
    }
  };

  return (
    <>
      {renderLayout()}

      <ChatSupport />
    </>
  );
};
export default LayoutApp;
