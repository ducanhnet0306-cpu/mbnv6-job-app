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
import { userAction } from '@/context/actions/user-action';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

export const NotifyDropDown = ({ badgeCount, maxBadge }) => {
  const {
    state: {
      user: { hasNewInbox }
    },
    dispatch
  } = useAppContext();

  const [showMenu, setShowMenu] = useState(false);
  const ref = useRef();

  const [hasNewNotify, setHasNewNotify] = useState(hasNewInbox || false);

  useEffect(() => {
    setHasNewNotify(hasNewInbox);
  }, [hasNewInbox, badgeCount]);

  useOnClickOutside(ref, () => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  const handleNotification = () => {
    dispatch({
      type: userAction.SET_HAS_NEW_INBOX,
      payload: { hasNewInbox: false }
    });
    setHasNewNotify(false);
    setShowMenu(!showMenu);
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
          <Notification
            showMenu={showMenu}
            setShowMenu={setShowMenu}
            isDropdown={true}
          />
        </NotifyWrapper>
      ) : null}
    </DropdownWrapper>
  );
};
