import { MenuWrapper, TopbarIcon } from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import ChatNotification from '@/components/common/notification/chat';
import { NotifyDropDown } from '@/components/common/notify-dropdown';
import { DropdownWrapper } from '@/components/common/notify-dropdown/style';
import { UnderlineButton } from '@/components/layout/type/common/style';
import { LineVertical } from '@/components/layout/type/common/header/header-top/header-nav/style';
import { Button, ButtonVariant } from '@/components/common/form';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';
const maxBadge = 99;

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const HeadNav = ({ config }) => {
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
    location.href = Resources.mbnPages.login(router.asPath);
  };

  const redirectToManageListing = () => {
    router.push(Resources.pages.manageListing);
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

      {/* showToFindJob được thêm vào sau, mặc định sẽ là undefined,
        nên sẽ ẩn button 'Đến xem tin đăng' khi showToFindJob = false, ngược lại sẽ hiển thị. */}
      {config.desktop.header.showToFindJob === false ? null : (
        <Button
          className="btn-switch"
          variant={ButtonVariant.solidBlue}
          onClick={onSwitch}
        >
          <span>Đến xem tin đăng</span>
        </Button>
      )}

      {config.desktop.header.showToManageListing && (
        <UnderlineButton
          onClick={redirectToManageListing}
          content="Về quản lý tin"
        />
      )}
    </MenuWrapper>
  );
};

export default HeadNav;
