import { MenuWrapper, TopbarIcon } from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import ChatNotification from '@/components/common/notification/chat';
import { Button, ButtonVariant } from '@/components/common/form';
import { NotifyDropDown } from '@/components/common/notify-dropdown';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const HeadNav = () => {
  const {
    state: {
      user: { authorized, self }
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
        <>
          <div>
            <RightTopbarIcon
              icon={
                <img
                  src="/icons/message.svg"
                  width="20px"
                  height="20px"
                  onClick={chatHandler}
                  alt="chat"
                />
              }
            />
            <ChatNotification />
          </div>
        </>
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

      <NotifyDropDown authorized={authorized} self={self} />

      {!authorized && (
        <Button variant={ButtonVariant.outlineGray} onClick={onLogin}>
          Đăng nhập
        </Button>
      )}

      <Button variant={ButtonVariant.solidBlue} onClick={onSwitch}>
        <span>Tìm việc làm</span>
        <img
          src="/icons/menus/switch.svg"
          width="20px"
          height="20px"
          alt="switch"
        />
      </Button>
    </MenuWrapper>
  );
};

export default HeadNav;
