'use client';

import {
  useReducer,
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode
} from 'react';
import type { Socket } from 'socket.io-client';
import { appInitialState, rootReducer } from './reducers';
import socketConn from '@/services/socket';
import { chatAction } from './actions/chat-aciton';
import { Constant } from '@/resources';
import { storage } from '@/browser/storage';

// Types for State (adjust based on your actual state structure)
interface UserState {
  self: any;
  jobseeker: any;
  authorized: boolean;
  loadingAuthorized: boolean;
  loadingJobseeker: boolean;
  unreadInbox: number;
  hasNewInbox: boolean;
  loginInfo: any;
  inboxes: any;
}

interface FilterState {
  filterListing: any;
}

interface CommonState {
  isMobile: boolean;
  commonData?: any;
}

interface ChatState {
  notification: any;
}

export interface AppState {
  user: UserState;
  filter: FilterState;
  common: CommonState;
  chat: ChatState;
}

// Types for Actions
export type AppAction =
  | { type: string; payload?: any }
  | { type: typeof chatAction.NOTIFICATION; payload: { notification: any } };

// Context Types
interface AppContextType {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}

interface SocketContextType {
  socket: Socket;
}

// Props Types
interface AppProviderProps {
  children: ReactNode;
  values?: any;
}

// Create Contexts with proper typing
const AppContext = createContext<AppContextType | undefined>(undefined);
const SocketContext = createContext<SocketContextType | undefined>(undefined);

const cancelSocket = process.env.NEXT_PUBLIC_CANCEL_SOCKET === 'true';

const AppProvider = ({ children, values }: AppProviderProps) => {
  const [state, dispatch] = useReducer(rootReducer, appInitialState);
  const [socket] = useState<Socket>(() => socketConn());

  useEffect(() => {
    if (!cancelSocket) {
      const token = storage.getCache(Constant.storageKey.token);
      if (token) {
        socket.connect();

        socket.on(Constant.event.connect, () => {
          console.log('Connected to socket server');
        });

        socket.on(Constant.event.notification, (res: any) => {
          dispatch({
            type: chatAction.NOTIFICATION,
            payload: { notification: res }
          });
        });

        socket.on(Constant.event.error, (res: any) => {
          console.log('error', res);
        });

        return () => {
          socket.off('notification');
        };
      }
    }
  }, [socket]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <SocketContext.Provider value={{ socket }}>
        {children}
      </SocketContext.Provider>
    </AppContext.Provider>
  );
};

// Custom hooks with proper error handling
const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

const useSocketContext = (): SocketContextType => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocketContext must be used within AppProvider');
  }
  return context;
};

export {
  AppContext,
  AppProvider,
  useAppContext,
  useSocketContext,
  SocketContext
};
