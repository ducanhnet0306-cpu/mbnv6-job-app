import { useEffect, useState } from 'react';
import { BadgeHot, HamburgerMenuWrapper, NotiNum } from './style';
import { useAppContext } from '@/context';
import Image from 'next/image';

const maxBadge = 99;

const HamburgerMenu = ({ config, setShowMenu }) => {
  const {
    state: {
      user: { unreadInbox, self, hasNewInbox },
      chat: { notification }
    }
  } = useAppContext();

  const [badgeCount, setBadgeCount] = useState(+unreadInbox + +notification);

  useEffect(() => {
    setBadgeCount(+unreadInbox + +notification);
  }, [badgeCount, unreadInbox, notification]);

  const [hasNewNotify, setHasNewNotify] = useState(false);

  useEffect(() => {
    setHasNewNotify(hasNewInbox);
  }, [hasNewInbox, unreadInbox]);

  if (!config.mobile.header.showHamburgerMenu) {
    return null;
  }

  return (
    <HamburgerMenuWrapper config={config} onClick={() => setShowMenu(true)}>
      {self?.has_deposit_reward ? (
        <BadgeHot>HOT</BadgeHot>
      ) : badgeCount > 0 ? (
        <NotiNum>
          {hasNewNotify && badgeCount > 0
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
