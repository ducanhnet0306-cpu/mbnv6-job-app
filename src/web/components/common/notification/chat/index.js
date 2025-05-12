import { useAppContext, useSocketContext } from '@/context';
import { useEffect } from 'react';
import { Constant } from '@/resources';
import styled from 'styled-components';

const UnreadCount = styled.span`
  position: absolute;
  width: 20px;
  height: 16px;
  top: -3px;
  right: -3px;
  font-size: 10px;
  color: #ffffff;
  line-height: 15px;
  font-weight: 700;
  text-align: center;
  background-color: #bf1d28;
  border-radius: 8px;
  border: 1px solid #ffffff;
`;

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

  return <>{notification > 0 && <UnreadCount>{notification}</UnreadCount>}</>;
};

export default ChatNotification;
