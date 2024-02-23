import { Constant } from '@/resources';
import useBroadcastChannel from './use-broadcast-channel';
import uuid from 'react-uuid';

export const logoutUid = uuid();

const useLogoutBroadcast = onLogoutDone => {
  const { postMessage } = useBroadcastChannel(
    Constant.broadcastChannel.logout,
    onLogoutDone
  );

  return () => postMessage(logoutUid);
};

export default useLogoutBroadcast;
