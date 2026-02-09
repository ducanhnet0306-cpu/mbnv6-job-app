import dynamic from 'next/dynamic';
import { useAppContext } from '@/context';

const ChatWidgetScroll = dynamic(
  () => import('@/components/common/chat/chat-scroll'),
  { ssr: false }
);

const ChatSupport = () => {
  const {
    state: {
      user: { authorized }
    }
  } = useAppContext();

  return <>{authorized && <ChatWidgetScroll />}</>;
};

export default ChatSupport;
