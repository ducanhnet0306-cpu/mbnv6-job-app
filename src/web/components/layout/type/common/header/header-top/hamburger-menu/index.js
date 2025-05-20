import { useEffect, useState } from 'react';
import { BadgeHot, HamburgerMenuWrapper, NotiNum } from './style';
import { useAppContext } from '@/context';
import Image from 'next/image';
import { storage } from '@/browser/storage';
import { Constant } from '@/resources';
import { useRouter } from 'next/router';

const maxBadge = 99;

const HamburgerMenu = ({ config, setShowMenu }) => {
  const {
    state: {
      user: { unreadInbox, self, lastInboxId },
      chat: { notification }
    }
  } = useAppContext();
  const router = useRouter();
  const [badgeCount, setBadgeCount] = useState(+unreadInbox + +notification);

  useEffect(() => {
    setBadgeCount(+unreadInbox + +notification);
  }, [badgeCount, unreadInbox, notification]);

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

  if (!config.mobile.header.showHamburgerMenu) {
    return null;
  }

  return (
    <HamburgerMenuWrapper config={config} onClick={() => setShowMenu(true)}>
      {self?.has_deposit_reward ? (
        <BadgeHot>HOT</BadgeHot>
      ) : badgeCount > 0 ? (
        <NotiNum>
          {hasNewNotify
            ? badgeCount > maxBadge
              ? maxBadge
              : badgeCount
            : notification || ''}
        </NotiNum>
      ) : (
        ''
      )}

      <Image width={16} height={16} alt="Menu" src="/icons/hamburger.svg" />
    </HamburgerMenuWrapper>
  );
};

export default HamburgerMenu;
