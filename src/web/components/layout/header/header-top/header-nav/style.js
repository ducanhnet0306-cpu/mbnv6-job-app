import styled from 'styled-components';
import { device } from 'styles/break-points';
import Link from 'next/link';
import { TabItem, TabWrapper } from '@/components/common/notification/style';
import ModalRemoveNotify from '@/components/common/notification/modal-remove';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import { storage } from '@/browser/storage';
import { inboxServices, jobServices } from '@/services';
import { Constant, Resources } from '@/resources';
import { userAction } from '@/context/actions/user-action';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/common/form';
import { toast } from 'react-toastify';
import { displayMobile } from '@/components/common';

export const UserMenuWrapper = styled.div`
  position: absolute;
  right: 0;
  margin-top: 6px;
  z-index: 10;
  background-color: #fff;
  box-shadow: 0px 1px 4px 0px #00000033;
  width: 300px;
  height: 500px;
  border-radius: 16px;
  overflow: hidden;

  > .scroll {
    overflow-y: auto;
    height: 100%;

    &::-webkit-scrollbar {
      width: 5px;
    }

    &::-webkit-scrollbar-track {
      background: #dadcdf;
      border-left: 2px solid white;
      border-right: 2px solid white;
    }

    &::-webkit-scrollbar-thumb {
      background: #b1b3b5;
      border-radius: 8px;
      background-clip: padding-box;
    }
  }
`;

export const NotifyWrapper = styled.div`
  position: absolute;
  right: 0;
  margin-top: 6px;
  z-index: 10;
  background-color: #fff;
  box-shadow: 0px 1px 4px 0px #00000033;
  width: 360px;
  height: 620px;
  border-radius: 16px;
  overflow: hidden;

  > .scroll {
    overflow-y: auto;
    height: 100%;

    &::-webkit-scrollbar {
      width: 5px;
    }

    &::-webkit-scrollbar-track {
      background: #dadcdf;
      border-left: 2px solid white;
      border-right: 2px solid white;
    }

    &::-webkit-scrollbar-thumb {
      background: #b1b3b5;
      border-radius: 8px;
      background-clip: padding-box;
    }
  }
`;

/* Nav Styled */
export const NavbarWrapper = styled.div`
  position: absolute;
  top: 32px;
  right: 0px;
  width: 272px;
  border-radius: 1px;
  background-color: var(--state-white);
  box-shadow: 4px 4px 16px rgba(0, 0, 0, 0.08);
  z-index: 101;
  :before {
    content: '';
    cursor: pointer;
    position: absolute;
    top: -12px;
    right: 0px;
    width: 50%;
    height: 15px;
  }
  a {
    width: 100%;
    display: block;
  }
`;

export const NavbarItemWrapper = styled.div`
  overflow: hidden;
  width: 100%;
  a {
    display: block !important;
  }
`;

export const NavbarItemHead = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 14px;
  height: 40px;
  cursor: pointer;
  background-color: var(--cement-lightest);
  border-bottom: 1px solid var(--cement-lighter);
  :last-child {
    border-bottom: none;
    p {
      font-weight: 400;
    }
  }
  &:hover {
    p {
      color: var(--default);
    }
    background-color: var(--lightest);
  }
  p {
    flex: 1;
    margin: 0px;
    margin-left: 6px;
    font-weight: 700;
    color: var(--cement-darker);
  }
  &.active {
    .iconArrow {
      transform: rotate(90deg);
    }
    border-bottom: none;
  }
  a {
    padding: 0px 97px 0px 6px;
    font-weight: 700;
    color: var(--cement-darker);
  }
`;

const IconLeft = styled.div`
  width: 24px;
  height: 24px;
  opacity: 0.6;
  background: url(${props => props.url}) no-repeat;
`;

const ButtonArrow = styled.button`
  cursor: pointer;
  width: 16px;
  height: 16px;
  border: none;
  outline: none;
  background-color: transparent;
  background: url('/icons/arrow-right.svg') no-repeat center;
  opacity: 0.6;
`;

export const NavbarSubWrapper = styled.ul`
  list-style: none;
  li {
    height: 38px;
  }
  li > a {
    line-height: 38px;
    text-decoration: none;
    color: var(--cement-darkest);
    display: block;
    padding-left: 52px;
    color: var(--cement-darker);
  }
  li > a:hover {
    color: var(--default);
    background-color: var(--lightest);
  }
`;

/* Nav Components */

export const NavbarItemLogout = ({ item }) => {
  return (
    <>
      <IconLeft url={item.icon_url} />
      <p>{item.name}</p>
      <ButtonArrow />
    </>
  );
};

export const NavbarItem = ({ item, onClickNav }) => {
  return (
    <NavbarItemWrapper onClick={onClickNav}>
      <Link href={item.url ? item.url : '#'}>
        <NavbarItemHead>
          <IconLeft url={item.icon_url} />
          <p>{item.name}</p>
          <ButtonArrow className="iconArrow" />
        </NavbarItemHead>
      </Link>
    </NavbarItemWrapper>
  );
};

const CircleWrapper = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  position: absolute;
  text-align: center;
  background-color: var(--default);
  top: 0px;
  right: -24px;
  display: flex;
  justify-content: center;
  align-items: center;
  span {
    color: var(--state-white);
    font-size: 11px;
  }
`;

export const TotalNotification = ({ total }) => {
  return (
    <CircleWrapper>
      <span>{total}</span>
    </CircleWrapper>
  );
};

export const MenuWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: flex-end;
  padding: 0;
  margin: 0;

  ${props => (props.showChatMobile ? displayMobile : null)}
`;

export const MenuItemWrapper = styled.li`
  display: flex;
  padding: 0;
  margin: 0;
  position: relative;
  cursor: pointer;

  a {
    display: flex;
    align-items: center;
    position: relative;
  }
  &:last-child {
    margin-right: 0;
  }
`;

const ButtonRouting = styled.button`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 40px;
  border-radius: 8px;
  padding: 8px 16px;

  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
  line-height: 22.5px;
`;

export const AddPostingButton = styled(ButtonRouting)`
  background-color: #ffd670;
  width: fit-content;
  color: #000000;

  /* &:hover {
    background-color: #043c9a;
    box-shadow: 0px 1px 2px 1px #00000029;
  } */
`;

export const LoginButton = styled(ButtonRouting)`
  border: solid 1px #00000033;
  background-color: #fff;
  color: #212325;
  padding: 8px 24px;

  &:hover {
    background-color: #00000026;
    border-color: #00000026;
  }
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

export const TopbarWrapper = styled.div`
  position: relative;
`;

const displayIconMobile = `
  ${device.down.lg`
    height: 32px;
    width: 32px;
  `}
`;

export const TopbarIcon = styled.span`
  height: 40px;
  width: 40px;
  border-radius: 40px;
  padding: 8px;
  background-color: #ecedef;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  ${props =>
    props.config?.mobile?.header?.showChat ? displayIconMobile : null}
`;

export const DropdownWrapper = styled.div`
  position: relative;
`;

export const UserMenuItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;

  .avatar {
    width: 40px;
    height: 40px;

    img {
      height: 100%;
      width: 100%;
      object-fit: cover;
      border-radius: 50%;
    }
  }
`;

/**-------------Notify--------------- */
const NotifyContainer = styled.div`
  background-color: #fff;
  margin-bottom: 40px;
`;

const LoadMore = styled.div`
  position: absolute;
  bottom: 0;
  background-color: #ffffff;
  width: 100%;
  text-align: center;
  padding-top: 7px;
  border-top: 1px solid #ecedef;
  height: 40px;
  cursor: pointer;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #000000;
  }
`;

const TabIds = {
  notify: 'notify',
  candidate: 'recruit'
};

const limit = 5;

export const NotificationHome = ({ setShowMenu }) => {
  const {
    state: {
      user: { authorized, self, unread }
    },
    dispatch
  } = useAppContext();

  const [activeTab, setActiveTab] = useState(TabIds.notify);
  const [commonInboxes, setCommonInboxes] = useState([]);
  const [candidateInboxes, setCandidateInboxes] = useState([]);
  const [itemRemove, setItemRemove] = useState(false);
  const [hiddenModal, setHiddenModal] = useState(false);
  const [activeModalRemove, setActiveModalRemove] = useState(false);
  const [commonInboxesLimit, setCommonInboxesLimit] = useState([]);
  const [candidateInboxesLimit, setCandidateInboxesLimit] = useState([]);

  /** Effects */
  useEffect(() => {
    if (authorized) {
      getInboxes();
      getHiddenModalStorage();
      getUnreads();
    }
  }, [authorized]);

  useEffect(() => {
    if (commonInboxes.length >= limit) {
      setCommonInboxesLimit(commonInboxes.slice(0, limit));
    } else {
      setCommonInboxesLimit(commonInboxes);
    }
  }, [commonInboxes]);

  useEffect(() => {
    if (candidateInboxes.length >= limit) {
      setCandidateInboxesLimit(candidateInboxes.slice(0, limit));
    } else {
      setCandidateInboxesLimit(candidateInboxes);
    }
  }, [candidateInboxes]);

  /** Functions */
  const getInboxes = async () => {
    const resp = await inboxServices.getInboxesPrivate({ id: self.id });
    if (resp.success) {
      const items = resp.data.items || [];
      setCommonInboxes(
        items.filter(i => i.code !== Constant.notify.code.candidate)
      );
      setCandidateInboxes(
        items.filter(i => i.code === Constant.notify.code.candidate)
      );
    }
  };

  const getUnreads = async () => {
    const resp = await jobServices.getUnread();
    if (resp.success) {
      dispatch({
        type: userAction.SET_UNREAD,
        payload: { data: resp.data.total }
      });
    }
  };

  const getHiddenModalStorage = () => {
    setHiddenModal(
      storage.getCache(Constant.storageKey.hiddenConfirmDeleteInboxModal)
    );
  };

  const onSelectTab = tabId => setActiveTab(tabId);

  return (
    <NotifyContainer>
      <TabWrapper>
        <TabItem
          title="Thông báo"
          activeTab={activeTab}
          id={TabIds.notify}
          onSelect={onSelectTab}
        />
        <TabItem
          title="Ứng viên"
          activeTab={activeTab}
          id={TabIds.candidate}
          onSelect={onSelectTab}
          unread={unread}
        />
      </TabWrapper>

      <TabContent
        id={TabIds.notify}
        activeTab={activeTab}
        items={commonInboxesLimit}
        needAuthDescription="Những thông tin hoạt động và tin tức mới nhất trên tài khoản của bạn sẽ xuất hiện tại đây."
        authorized={authorized}
        hiddenModal={hiddenModal}
        setActiveModalRemove={setActiveModalRemove}
        setItemRemove={setItemRemove}
        onReload={getInboxes}
      />
      <TabContent
        id={TabIds.candidate}
        activeTab={activeTab}
        items={candidateInboxesLimit}
        needAuthDescription="Vui lòng đăng nhập để nhận thông báo"
        authorized={authorized}
        hiddenModal={hiddenModal}
        setActiveModalRemove={setActiveModalRemove}
        setItemRemove={setItemRemove}
        setShowMenu={setShowMenu}
        onReload={getInboxes}
      />

      {!hiddenModal && (
        <ModalRemoveNotify
          isActive={activeModalRemove}
          setIsActive={setActiveModalRemove}
          itemRemove={itemRemove}
          getHiddenModalStorage={getHiddenModalStorage}
          onReload={getInboxes}
        />
      )}
    </NotifyContainer>
  );
};

const EmptyWrapper = styled.div`
  padding: 48px 0 40px 0;
  display: flex;
`;

const EmptyContent = styled.div`
  margin: auto;
  width: 336px;
  height: 314px;
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 8px;

  button {
    width: 240px;
    height: 40px;
  }
`;

const EmptyDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  text-align: center;
  width: 294px;
  height: 74px;
  margin-bottom: 10px;

  h2 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #454749;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #454749;
  }
`;

const NeedAuthorized = ({ description }) => {
  const router = useRouter();

  const onLogin = () => {
    router.push(Resources.mbnPages.login(router.asPath));
  };

  return (
    <EmptyWrapper>
      <EmptyContent>
        <img alt="noti" src="/images/inbox/empty.png" />
        <EmptyDescription>
          <div>
            <h2>Chưa có thông báo mới.</h2>
            <p>{description}</p>
          </div>
        </EmptyDescription>
        <Button variant={ButtonVariant.solidBlue} onClick={onLogin}>
          Đăng nhập ngay
        </Button>
      </EmptyContent>
    </EmptyWrapper>
  );
};

const Empty = () => (
  <EmptyWrapper>
    <EmptyContent>
      <img alt="noti" src="/images/inbox/empty.png" />
      <EmptyDescription>
        <div>
          <h2>Chưa có thông báo mới</h2>
        </div>
      </EmptyDescription>
    </EmptyContent>
  </EmptyWrapper>
);

const NotifyItemWrapper = styled.div`
  width: 100%;
  padding: 16px;
  cursor: pointer;
  background-color: var(
    ${props => (props.read ? '--state-white' : '--blue-lightest')}
  );
  position: relative;
`;

const NotifyItemMain = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const NotifyIconWrapper = styled.div`
  margin-right: 16px;
`;

const NotifyIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  position: relative;
  img {
    width: 48px;
    height: 48px;
    margin: 0;
  }
`;

const NotifyInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const NotifyInfoContent = styled.div`
  display: flex;
  flex-direction: column;
  .title {
    font-size: 12px;
    font-weight: 700;
    line-height: 20px;
  }
  .content {
    font-size: 12px;
    font-weight: 400;
    line-height: 20px;
  }
  span {
    font-size: 11px;
    line-height: 14px;
    color: #717375;
  }
`;

const ButtonRemove = styled.button`
  cursor: pointer;
  width: 16px;
  height: 16px;
  background: url('/icons/delete-icon.svg') no-repeat center;
  opacity: 0.6;
  padding: 12px;
`;

const NotifyItem = ({
  item,
  setItemRemove,
  hiddenModal,
  setActiveModal,
  setShowMenu,
  onReload
}) => {
  const router = useRouter();

  const handleMarkRead = async inbox => {
    if (item.is_read_only) {
      if (item.action === Constant.notify.action.openNewTab) {
        window.open(inbox.target_url);
      } else {
        router.push(inbox.target_url);
      }
    } else {
      const resp = await inboxServices.markReadInboxesPrivate(inbox.id);
      if (resp.success) {
        onItemActionFired(inbox);

        setTimeout(() => {
          if (setShowMenu) {
            setShowMenu(false);
          }
        }, 500);
      }
    }
  };

  const onItemActionFired = item => {
    if (item.action === Constant.notify.action.popup) {
    } else {
      router.push(item.target_url ?? '#');
    }
  };

  const removeInboxes = async id => {
    const resp = await inboxServices.deleteInboxesPrivate(id);
    if (resp.success) {
      toast.success(resp.data.message);
      onReload();
    } else {
      toast.error(resp.error.message);
    }
  };

  const handleRemove = id => {
    if (hiddenModal) {
      removeInboxes(id);
    } else {
      setActiveModal(true);
      setItemRemove(id);
    }
  };

  const iconName = item.is_read ? `${item.code}-da-xem` : item.code;
  const icon = `/images/inbox/${iconName}.png`;

  return (
    <NotifyItemWrapper read={item.is_read}>
      <div className="flex-middle">
        <NotifyItemMain onClick={() => handleMarkRead(item)}>
          <NotifyIconWrapper>
            <NotifyIcon>
              <img src={icon} alt="" />
            </NotifyIcon>
          </NotifyIconWrapper>
          <NotifyInfo>
            <NotifyInfoContent>
              <p className="title">{item.type_name}</p>
              <p
                dangerouslySetInnerHTML={{ __html: item.subject }}
                className="content"
              />
              <span>{item.created_display}</span>
            </NotifyInfoContent>
          </NotifyInfo>
        </NotifyItemMain>

        {!item.is_read_only && (
          <ButtonRemove onClick={() => handleRemove(item.id)} />
        )}
      </div>
    </NotifyItemWrapper>
  );
};

const TabContentWrapper = styled.div`
  display: ${props => (props.active ? 'block' : 'none')};

  ${device.down.md`
    :last-child {
      border-bottom-left-radius: 8px;
      border-bottom-right-radius: 8px;
  }  
  `}
`;

const TabContent = ({
  id,
  activeTab,
  items,
  authorized,
  needAuthDescription,
  setItemRemove,
  hiddenModal,
  setActiveModalRemove,
  setShowMenu,
  onReload
}) => {
  const isEmpty = !items || items?.length === 0;
  const router = useRouter();

  const loadMore = () => {
    setShowMenu(false);
    router.push(Resources.pages.notify);
  };

  return (
    <TabContentWrapper active={id === activeTab}>
      {authorized ? (
        <>
          {isEmpty ? (
            <Empty />
          ) : (
            <>
              {items?.map((item, index) => (
                <NotifyItem
                  key={index}
                  item={item}
                  setItemRemove={setItemRemove}
                  hiddenModal={hiddenModal}
                  setActiveModal={setActiveModalRemove}
                  setShowMenu={setShowMenu}
                  onReload={onReload}
                />
              ))}

              <LoadMore onClick={loadMore}>
                <span>Xem thêm</span>
              </LoadMore>
            </>
          )}
        </>
      ) : (
        <NeedAuthorized description={needAuthDescription} />
      )}
    </TabContentWrapper>
  );
};
