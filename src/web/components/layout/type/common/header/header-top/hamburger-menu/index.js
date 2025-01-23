import { useEffect, useState } from 'react';
import { BadgeHot, HamburgerMenuWrapper, NotiNum } from './style';
import { useAppContext } from '@/context';
import Image from 'next/image';

const maxBadge = 99;

const HamburgerMenu = ({ config, setShowMenu }) => {
  const {
    state: {
      user: { unreadInbox },
      chat: { notification }
    }
  } = useAppContext();

  const [badgeCount, setBadgeCount] = useState(+unreadInbox + +notification);

  useEffect(() => {
    setBadgeCount(+unreadInbox + +notification);
  }, [badgeCount, unreadInbox, notification]);

  if (!config.mobile.header.showHamburgerMenu) {
    return null;
  }

  return (
    <HamburgerMenuWrapper config={config} onClick={() => setShowMenu(true)}>
      {/** Tạm thời đóng, xong chương trình Thần tài sẽ hiển thị lại */}
      {/* {badgeCount > 0 && (
        <NotiNum>{badgeCount > maxBadge ? maxBadge : badgeCount}</NotiNum>
      )} */}

      <BadgeHot>HOT</BadgeHot>
      <Image width={16} height={16} alt="Menu" src="/icons/hamburger.svg" />
    </HamburgerMenuWrapper>
  );
};

export default HamburgerMenu;
