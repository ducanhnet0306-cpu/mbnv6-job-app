import { useOnClickOutside } from '@/hooks/use-click-outside';
import { useEffect, useRef, useState } from 'react';
import {
  DropdownWrapper,
  NotiNum,
  Notification,
  NotifyWrapper,
  TopbarIcon
} from './style';
import { useAppContext } from '@/context';
import { storage } from '@/browser/storage';
import { Constant } from '@/resources';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

export const NotifyDropDown = ({ badgeCount, maxBadge }) => {
  const {
    state: {
      user: { lastInboxId }
    }
  } = useAppContext();
  const [showMenu, setShowMenu] = useState(false);
  const ref = useRef();

  const [hasNewNotify, setHasNewNotify] = useState(false);

  useEffect(() => {
    const getStore = async () => {
      if (badgeCount > 0) {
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
  }, [badgeCount, showMenu]);

  useOnClickOutside(ref, () => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  const handleNotification = () => {
    setShowMenu(!showMenu);
    onSaveNotify();
  };

  const onSaveNotify = () => {
    if (lastInboxId) {
      storage.setCache(Constant.storageKey.inboxesLatestId, lastInboxId);
    }
  };

  return (
    <DropdownWrapper ref={ref}>
      <RightTopbarIcon
        onClick={handleNotification}
        icon={
          <img src="/icons/bell.svg" width="20px" height="20px" alt="notify" />
        }
      />

      {hasNewNotify && (
        <NotiNum>{badgeCount > maxBadge ? maxBadge : badgeCount}</NotiNum>
      )}

      {showMenu ? (
        <NotifyWrapper show={showMenu}>
          <Notification showMenu={showMenu} setShowMenu={setShowMenu} />
        </NotifyWrapper>
      ) : null}
    </DropdownWrapper>
  );
};
