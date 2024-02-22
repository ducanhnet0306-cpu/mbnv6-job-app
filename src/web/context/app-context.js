'use client';

import {
  useReducer,
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';
import { appInitialState, rootReducer } from './reducers';
import socketConn from 'services/socket';
import { chatAction } from './actions/chat-aciton';
import { Constant } from '@/resources';
import { toast } from 'react-toastify';
import useLogoutBroadcast, { logoutUid } from '@/hooks/use-logout-broadcast';
import { isBrowser } from '@/utils/common';

const AppContext = createContext({});
const SocketContext = createContext({});

const cancelSocket = process.env.NEXT_PUBLIC_CANCEL_SOCKET === 'true';

const AppProvider = ({ children, values }) => {
  const [state, dispatch] = useReducer(rootReducer, appInitialState);
  const [socket] = useState(() => socketConn());

  const [toastMsg, setToastMsg] = useState(false);

  const onLogoutFromBroadcast = tabUid => {
    // Cùng tab sẽ không redirect về home.
    if (tabUid !== logoutUid) {
      setToastMsg(true);
    }
  };
  useLogoutBroadcast(onLogoutFromBroadcast);

  if (isBrowser) {
    window.onfocus = () => {
      if (toastMsg) {
        toast.error('Đã đăng xuất tài khoản, bạn cần đăng nhập lại');
        setToastMsg(false);
        // Settimeout để đợi user đọc error message ở trên.
        setTimeout(() => {
          location.href = '/';
        }, 1500);
      }
    };
  }

  useEffect(() => {
    if (!cancelSocket) {
      socket.connect();
      socket.on(Constant.event.connect, () => {
        console.log('Connected to socket server');
      });

      socket.on(Constant.event.notification, res => {
        dispatch({
          type: chatAction.NOTIFICATION,
          payload: { notification: res }
        });
      });

      socket.on(Constant.event.error, res => {
        console.log('error', res);
      });

      return () => {
        socket.off('notification');
      };
    }
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <SocketContext.Provider value={{ socket }}>
        {children}
      </SocketContext.Provider>
    </AppContext.Provider>
  );
};

const useAppContext = () => useContext(AppContext);
const useSocketContext = () => useContext(SocketContext);

export {
  AppContext,
  AppProvider,
  useAppContext,
  useSocketContext,
  SocketContext
};
