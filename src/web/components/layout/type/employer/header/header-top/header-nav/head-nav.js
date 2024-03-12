import { MenuWrapper, TopbarIcon } from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import ChatNotification from '@/components/common/notification/chat';
import { Button, ButtonVariant } from '@/components/common/form';
import { NotifyDropDown } from '@/components/common/notify-dropdown';
import { useEffect } from 'react';
import { inboxServices } from '@/services';
import { DropdownWrapper } from '@/components/common/notify-dropdown/style';
import { userAction } from '@/context/actions/user-action';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';
const maxBadge = 99;

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const HeadNav = () => {
  const {
    state: {
      user: { authorized, unreadInbox }
    },
    dispatch
  } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    if (authorized) {
      getUnreadInboxesAuthorized();
    } else {
      getUnreadInboxesUnAuthorized();
    }
  }, [authorized]);

  const dispatchUnreadInbox = unread => {
    dispatch({ type: userAction.SET_UNREAD_INBOX, payload: { unread } });
  };

  const getUnreadInboxesAuthorized = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();
    if (resp.success) {
      dispatchUnreadInbox(resp.data.total_unreads);
    }
  };

  const getUnreadInboxesUnAuthorized = async () => {
    const resp = await inboxServices.getLatestPublicInboxes();
    if (resp.success) {
      dispatchUnreadInbox(resp.data.total);
    }
  };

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
                onClick={chatHandler}
                alt="chat"
              />
            }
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
