import { useOnClickOutside } from '@/hooks/use-click-outside';
import { useRef, useState } from 'react';
import {
  DropdownWrapper,
  NotificationHome,
  NotifyWrapper,
  TopbarIcon
} from './style';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

export const NotifyDropDown = () => {
  const [showMenu, setShowMenu] = useState(false);
  const ref = useRef();

  useOnClickOutside(ref, () => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  return (
    <DropdownWrapper>
      <RightTopbarIcon
        onClick={() => setShowMenu(!showMenu)}
        icon={<img src="/icons/bell.svg" width="20px" height="20px" />}
      />

      {showMenu && (
        <NotifyWrapper ref={ref}>
          <div className="scroll">
            <NotificationHome setShowMenu={setShowMenu} />
          </div>
        </NotifyWrapper>
      )}
    </DropdownWrapper>
  );
};
