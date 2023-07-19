import dynamic from "next/dynamic";
import { useAppContext } from "context";

const ChatWidgetScroll = dynamic(
  () => import("components/common/chat/chat-scroll"),
  { ssr: false }
);

function ChatSupport() {
  const { state: { authorize: { authorized } } } = useAppContext();

  return (
    <>
      {authorized && <ChatWidgetScroll />}
    </>
  );
}

export default ChatSupport;
