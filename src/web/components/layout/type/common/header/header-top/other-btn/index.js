import { useAppContext } from '@/context';
import { NotiNum, OtherBtnWrapper } from './style';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { Constant, Resources } from '@/resources';
import { useEffect, useState } from 'react';
import { storage } from '@/browser/storage';

const maxBadge = 99;
const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

const OtherBtn = ({ config }) => {
  const {
    state: {
      user: { unreadInbox, authorized, lastInboxId },
      chat: { notification }
    }
  } = useAppContext();

  const router = useRouter();
  const [hasNewNotify, setHasNewNotify] = useState(false);

  useEffect(() => {
    const getStore = async () => {
      if (unreadInbox > 0) {
        let isDifferentId = false;
        const isLast = await storage.getCache(
          Constant.storageKey.inboxesLatestId
        );
        if (isLast) {
          isDifferentId = isLast != lastInboxId;
        } else {
          isDifferentId = true;
        }
        setHasNewNotify(isDifferentId);
      } else {
        setHasNewNotify(false);
      }
    };
    getStore();
  }, [unreadInbox, router]);

  const chatHandler = () => {
    if (allowChat) {
      window.open(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
    } else {
      toastUnimplementFeature();
    }
  };

  const redirectNotifyPage = () => {
    if (!authorized) {
      router.push(Resources.mbnPages.login(router.asPath));
    } else {
      router.push(Resources.pages.notify);
    }

    if (lastInboxId) {
      storage.setCache(Constant.storageKey.inboxesLatestId, lastInboxId);
    }
  };

  if (!config.mobile.header.showOtherBtn) {
    return null;
  }

  return (
    <>
      <OtherBtnWrapper config={config} onClick={redirectNotifyPage}>
        {hasNewNotify && (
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
    </>
  );
};

export default OtherBtn;
