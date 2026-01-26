import { useAppContext } from '@/context';
import { NotiNum, OtherBtnWrapper } from './style';
import Image from 'next/image';
import { Resources } from '@/resources';
import { useEffect, useState } from 'react';
import LoginPopup from '@/components/common/login-popup';
import { useRouter } from 'next/navigation';

const maxBadge = 99;
const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

const OtherBtn = ({ config }) => {
  const {
    state: {
      user: { unreadInbox, authorized, hasNewInbox },
      chat: { notification }
    }
  } = useAppContext();

  const router = useRouter();

  const [hasNewNotify, setHasNewNotify] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [returnUrl, setReturnUrl] = useState('');

  useEffect(() => {
    setHasNewNotify(hasNewInbox);
  }, [hasNewInbox, unreadInbox]);

  const chatHandler = () => {
    if (allowChat) {
      if (!authorized) {
        setOpenLogin(true);
        setReturnUrl(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
      } else {
        window.open(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
      }
    } else {
      toastUnimplementFeature();
    }
  };

  const redirectNotifyPage = () => {
    if (!authorized) {
      setOpenLogin(true);
      setReturnUrl(Resources.pages.notify);
    } else {
      router.push(Resources.pages.notify);
    }
  };

  if (!config.mobile.header.showOtherBtn) {
    return null;
  }

  return (
    <>
      <OtherBtnWrapper config={config} onClick={redirectNotifyPage}>
        {hasNewNotify && unreadInbox > 0 && (
          <NotiNum>{unreadInbox > maxBadge ? maxBadge : unreadInbox}</NotiNum>
        )}
        <Image width={16} height={16} alt="Menu" src="/icons/bell.svg" />
      </OtherBtnWrapper>
      <OtherBtnWrapper config={config} onClick={chatHandler}>
        {notification > 0 && (
          <NotiNum>{notification > maxBadge ? maxBadge : notification}</NotiNum>
        )}
        <Image width={16} height={16} alt="Menu" src="/icons/message.svg" />
      </OtherBtnWrapper>

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
        />
      )}
    </>
  );
};

export default OtherBtn;
