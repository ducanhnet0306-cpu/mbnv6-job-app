import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { userServices } from '@/services';
const chatUrl = process.env.NEXT_PUBLIC_CHAT_URL;

const ChatRoomRequest = () => {
  const router = useRouter();

  useEffect(() => {
    if (!router.isReady) return;
    const request_id = router.query.id;
    const site_id = 3;
    userServices.chatRoomRequest({ request_id, site_id }).then(resp => {
      if (resp.success) {
        document.location.href = chatUrl + `/join/${resp.data.room}`;
      }
    });
  }, [router]);

  return <></>;
};
ChatRoomRequest.config = {
  auth: true,
  layout: 'none',
  footer: false,
  desktop: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: false
};

export default ChatRoomRequest;
