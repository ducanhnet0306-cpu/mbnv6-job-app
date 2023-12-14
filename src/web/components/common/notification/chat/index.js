import { useAppContext, useSocketContext } from '@/context';
import { UnreadCount } from './style';
import { useEffect } from 'react';
import { Constant } from '@/resources';

const ChatNotification = ({ config }) => {
  const { socket } = useSocketContext();
  const {
    state: {
      user: { authorized, self },
      chat: { notification }
    }
  } = useAppContext();

  useEffect(() => {
    if (authorized) {
      socket.emit(Constant.event.notification, self.id);
    }
  }, [authorized]);

  return (
    <>
      {notification > 0 && (
        <UnreadCount config={config}>{notification}</UnreadCount>
      )}
    </>
  );
};

export default ChatNotification;
