'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { toast } from 'react-toastify';
import { Constant, Resources } from '@/resources';
import { useAppContext, useSocketContext } from '@/context';
import { commonAction } from '@/context/actions/common-action';
import { userAction } from '@/context/actions/user-action';
import { storage } from '@/browser/storage';
import { inboxServices, jobseekerServices, userServices } from '@/services';
import CommonLayout from '@/components/layout/type/common';
import EmployerLayout from '@/components/layout/type/employer';
import ChatSupport from '@/components/layout/footer/chat-support';
import GlobalStyleApp from '@/styles/global-style-app';

const Toast = dynamic(() => import('@/components/common/toast'), {
  ssr: false
});

// Types
interface LayoutConfig {
  auth: boolean;
  layout: string;
  isBgr?: boolean;
  footer?: boolean;
  desktop?: Record<string, any>;
  mobile?: Record<string, any>;
}

interface LayoutAppProps {
  children: React.ReactNode;
  config?: LayoutConfig;
  menuConfig?: Record<string, any>;
  footer?: Record<string, any>;
  categoryConfig?: Record<string, any>;
  citiesConfig?: Record<string, any>;
}

interface UserSelf {
  user_uid: string;
  id: number | string;
  [key: string]: any;
}

interface InboxData {
  total_unreads?: number;
  total?: number;
  has_new?: boolean;
  candidate?: {
    has_new?: boolean;
    [key: string]: any;
  };
  common?: {
    has_new?: boolean;
    [key: string]: any;
  };
  [key: string]: any;
}

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  [key: string]: any;
}

const LayoutApp = (props: LayoutAppProps) => {
  const {
    state: {
      user: { authorized },
      filter: { filterListing }
    },
    dispatch
  } = useAppContext();

  const { config } = props;
  const router = useRouter();
  const { socket } = useSocketContext();

  function handleResize(): void {
    const size = { width: window.innerWidth, height: window.innerHeight };
    const isMobile = size.width < Constant.layout.width.lg;
    setIsMobile(isMobile);
  }

  const setIsMobile = (isMobile: boolean): void => {
    dispatch({ type: commonAction.RESIZE, payload: { isMobile } });
  };

  useEffect(() => {
    const isMobile = window.innerWidth < Constant.layout.width.lg;
    setIsMobile(isMobile);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const key = localStorage.getItem('auth_request_key');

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
  }, [config?.auth]);

  const checkLogin = async (tokenKey: string): Promise<void> => {
    const resp: ApiResponse<{ token: string }> = await userServices.getToken({
      request_id: tokenKey
    });

    if (resp.success && resp.data?.token) {
      storage.setCache(Constant.storageKey.token, resp.data.token);
      await validToken();

      toast.success('Đã đăng nhập thành công');
    } else {
      toast.error('Đăng nhập không thành công');
    }

    const url = new URL(decodeURIComponent(window.location.href));
    url.searchParams.delete('key');
    url.searchParams.delete('return_from');
    localStorage.removeItem('auth_request_key');
    router.replace(url.toString());
  };

  const validToken = async (): Promise<void> => {
    const resp: ApiResponse<UserSelf> = await userServices.validToken();

    if (resp && resp.success && resp.data) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
      actionsAfterLoginSuccess(resp.data);
    } else {
      actionsIfNotLogin();
    }
  };

  const actionsIfNotLogin = (): void => {
    if (config?.auth) {
      const returnUrl = window.location.pathname + window.location.search;
      window.location.href = Resources.mbnPages.login(returnUrl);
    } else {
      getUnreadInboxesUnAuthorized();
      dispatch({ type: userAction.SET_JOBSEEKER, payload: { data: null } });
    }
  };

  const actionsAfterLoginSuccess = (self: UserSelf): void => {
    connectChatSocket(self);
    getJobSeeker();
    getLoginInfo();
    getUnreadInboxesAuthorized();
  };

  const dispatchUnreadInbox = (unread: number): void => {
    dispatch({ type: userAction.SET_UNREAD_INBOX, payload: { unread } });
  };

  const getUnreadInboxesAuthorized = async (): Promise<void> => {
    const resp: ApiResponse<InboxData> =
      await inboxServices.getLatestPrivateInboxes();

    if (resp.success && resp.data) {
      dispatchUnreadInbox(resp.data.total_unreads || 0);
      actionUpdateInbox(resp.data);
      dispatchSetInboxes(resp.data);
    }
  };

  const getLoginInfo = async (): Promise<void> => {
    const resp: ApiResponse = await userServices.getLoginInfo();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_LOGIN_INFO,
        payload: { loginInfo: { ...resp.data } }
      });
    }
  };

  const getUnreadInboxesUnAuthorized = async (): Promise<void> => {
    const resp: ApiResponse<InboxData> =
      await inboxServices.getLatestPublicInboxes();
    if (resp.success && resp.data) {
      dispatchUnreadInbox(resp.data.total || 0);
      const hasNew = resp.data.has_new || false;
      dispatch({
        type: userAction.SET_HAS_NEW_INBOX,
        payload: { hasNewInbox: hasNew }
      });
      dispatchSetInboxes(resp.data);
    }
  };

  const actionUpdateInbox = (items: InboxData): void => {
    const { candidate, common } = items;
    const hasNew = common?.has_new || candidate?.has_new || false;
    dispatch({
      type: userAction.SET_HAS_NEW_INBOX,
      payload: { hasNewInbox: hasNew }
    });
  };

  const connectChatSocket = (self: UserSelf): void => {
    const { user_uid, id } = self;
    socket.emit(Constant.event.join_room, { user_uid, user_id: id });
  };

  const getJobSeeker = async (): Promise<void> => {
    dispatch({ type: userAction.SET_LOADING_JOBSEEKER, payload: {} });

    const resp: ApiResponse = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    } else {
      dispatch({ type: userAction.GET_JOBSEEKER_ERROR, payload: {} });
    }
  };

  const dispatchSetInboxes = (data: InboxData): void => {
    dispatch({ type: userAction.SET_INBOXES, payload: data });
  };

  const renderLayout = (): React.ReactNode => {
    switch (config?.layout) {
      case Constant.layout.style.common:
        return <CommonLayout {...props} filterValues={filterListing} />;

      case Constant.layout.style.employer:
        return <EmployerLayout {...props} />;

      default:
        return <>{props.children}</>;
    }
  };

  return (
    <>
      <GlobalStyleApp isBgr={config?.isBgr} />
      {renderLayout()}
      <Toast />
      <ChatSupport />
    </>
  );
};

export default LayoutApp;
