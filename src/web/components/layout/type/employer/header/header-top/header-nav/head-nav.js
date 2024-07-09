import { MenuWrapper, TopbarIcon } from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import ChatNotification from '@/components/common/notification/chat';
import { NotifyDropDown } from '@/components/common/notify-dropdown';
import { DropdownWrapper } from '@/components/common/notify-dropdown/style';
import { ButtonUnderline } from '@/components/layout/type/common/style';
import { LineVertical } from '@/components/layout/type/common/header/header-top/header-nav/style';
import { Button, ButtonVariant } from '@/components/common/form';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';
const maxBadge = 99;

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const HeadNav = () => {
  const {
    state: {
      user: { authorized, unreadInbox }
    }
  } = useAppContext();
  const router = useRouter();

  const chatHandler = () => {
    window.open(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
  };

  const onSwitch = () => {
    router.push('/');
  };

  const onLogin = () => {
    router.push(Resources.mbnPages.login(router.asPath));
  };

  return (
    <MenuWrapper>
      {allowChat && (
        <DropdownWrapper>
          <RightTopbarIcon
            icon={
              <img
                src="/icons/message.svg"
                width="20px"
                height="20px"
                alt="chat"
              />
            }
            onClick={chatHandler}
          />
          <ChatNotification />
        </DropdownWrapper>
      )}

      <RightTopbarIcon
        icon={
          <img
            src="/icons/heart.svg"
            width="20px"
            height="20px"
            alt="favorite"
          />
        }
      />

      <NotifyDropDown badgeCount={unreadInbox} maxBadge={maxBadge} />

      {!authorized && (
        <>
          <LineVertical color="#A3A3A3" />

          <Button variant={ButtonVariant.outline} onClick={onLogin}>
            Đăng nhập
          </Button>
        </>
      )}

      <Button
        className="btn-switch"
        variant={ButtonVariant.solidBlue}
        onClick={onSwitch}
      >
        <span>Đến xem tin đăng</span>
      </Button>
    </MenuWrapper>
  );
};

export default HeadNav;
