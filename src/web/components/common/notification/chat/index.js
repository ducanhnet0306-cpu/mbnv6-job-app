import { useAppContext, useSocketContext } from '@/context';
import { Notification, UnreadCount } from './style';
import { useEffect } from 'react';
import { Constant } from '@/resources';

const ChatNotification = () => {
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
        <UnreadCount>
          <Notification>{notification}</Notification>
        </UnreadCount>
      )}
    </>
  );
};

export default ChatNotification;
