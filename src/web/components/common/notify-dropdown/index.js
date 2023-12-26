import { useOnClickOutside } from '@/hooks/use-click-outside';
import { useRef, useState } from 'react';
import {
  DropdownWrapper,
  Notification,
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

      <NotifyWrapper ref={ref} show={showMenu}>
        <div className="scroll">
          <Notification showMenu={showMenu} setShowMenu={setShowMenu} />
        </div>
      </NotifyWrapper>
    </DropdownWrapper>
  );
};
