import { useOnClickOutside } from '@/hooks/use-click-outside';
import { useRef, useState } from 'react';
import {
  DropdownWrapper,
  NotiNum,
  Notification,
  NotifyWrapper,
  TopbarIcon
} from './style';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

export const NotifyDropDown = ({ badgeCount, maxBadge }) => {
  const [showMenu, setShowMenu] = useState(false);
  const ref = useRef();

  useOnClickOutside(ref, () => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  return (
    <DropdownWrapper ref={ref}>
      <RightTopbarIcon
        onClick={() => setShowMenu(!showMenu)}
        icon={
          <img src="/icons/bell.svg" width="20px" height="20px" alt="notify" />
        }
      />

      {badgeCount > 0 && (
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
