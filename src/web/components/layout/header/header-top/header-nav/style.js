import styled from 'styled-components';
import { device } from 'styles/break-points';
import { Resources } from 'resources';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { inboxService } from '@/services/inbox-service';
import { useRouter } from 'next/router';
import { storage } from '@/browser/storage';
import ModalRemoveNotify from '@/components/notification/modal-remove';
import { toast } from 'react-toastify';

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

  ${device.down.lg`
    display: none;
    flex: 0;
  `};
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
  background-color: var(--default);
  width: 140px;

  &:hover {
    background-color: #043c9a;
    box-shadow: 0px 1px 2px 1px #00000029;
  }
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
`;

export const UserWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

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

const NotificationWrapper = styled.div`
  position: absolute;
  background-color: #fff;
  width: 360px;
  height: 620px;
  top: 50px;
  right: 0;
  box-shadow: 0px 1px 4px 0px #00000033;
  z-index: 5;
  border-radius: 8px;
`;

const NotificationTitleWrapper = styled.div`
  display: flex;
`;

const NotificationTitle = styled.div`
  border-bottom: 2px solid #dadcdf;
  width: 50%;
  text-align: center;
  padding: 12px 44px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 400;
  line-height: 24px;

  &.active {
    border-bottom: 2px solid #0671ca;
    color: #0671ca;
  }
`;

const Badge = styled.div`
  width: 20px;
  height: 16px;
  border-radius: 8px;
  background: linear-gradient(0deg, #bf1d28, #bf1d28),
    linear-gradient(0deg, #ffffff, #ffffff);
  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
  color: #fff;
  text-align: center;
`;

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

const NotifyItem = props => {
  const router = useRouter();
  const {
    item,
    setItemRemove,
    activeTab,
    handleClickNotify,
    hiddenModal,
    setActiveModal
  } = props;

  const handleMarkRead = async inbox => {
    if (item.is_read_only) {
      if (item.action == 'open-new-tab') {
        window.open(inbox.target_url);
      } else {
        router.push(inbox.target_url);
      }
    } else {
      const resp = await inboxService.markReadInboxesPrivate(inbox.id);
      if (resp.success) {
        if (handleClickNotify) {
          handleClickNotify(inbox);
        }
      }
    }
  };

  const removeInboxes = async id => {
    const resp = await inboxService.deleteInboxesPrivate(id);
    if (resp.success) {
      toast.success(resp.message);
    } else {
      toast.error(resp.message);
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

  return (
    <>
      {activeTab == 'recruit' && item.code == 'ung-vien-ung-tuyen' ? (
        <NotifyItemWrapper read={item.is_read}>
          <NotifyItemMain onClick={() => handleMarkRead(item)}>
            <NotifyIconWrapper>
              <NotifyIcon>
                <img
                  src={`/images/inbox/${
                    item.is_read ? `${item.code}-da-xem` : item.code
                  }.png`}
                  alt=""
                />
              </NotifyIcon>
            </NotifyIconWrapper>
            <NotifyInfo>
              <NotifyInfoContent>
                <p className="title">{item.type_name}</p>
                <p
                  dangerouslySetInnerHTML={{ __html: item.subject }}
                  className="content"
                ></p>
                <span>{item.created_display}</span>
              </NotifyInfoContent>
            </NotifyInfo>
            {!item.is_read_only && (
              <ButtonRemove onClick={() => handleRemove(item.id)} />
            )}
          </NotifyItemMain>
        </NotifyItemWrapper>
      ) : (
        <>
          {activeTab == 'notify' && item.code !== 'ung-vien-ung-tuyen' && (
            <NotifyItemWrapper read={item.is_read}>
              <NotifyItemMain onClick={() => handleMarkRead(item)}>
                <NotifyIconWrapper>
                  <NotifyIcon>
                    <img
                      src={`/images/inbox/${
                        item.is_read ? `${item.code}-da-xem` : item.code
                      }.png`}
                      alt=""
                    />
                  </NotifyIcon>
                </NotifyIconWrapper>
                <NotifyInfo>
                  <NotifyInfoContent>
                    <p className="title">{item.type_name}</p>
                    <p
                      dangerouslySetInnerHTML={{ __html: item.subject }}
                      className="content"
                    ></p>
                    <span>{item.created_display}</span>
                  </NotifyInfoContent>
                </NotifyInfo>
                {!item.is_read_only && (
                  <ButtonRemove onClick={() => handleRemove(item.id)} />
                )}
              </NotifyItemMain>
            </NotifyItemWrapper>
          )}
        </>
      )}
    </>
  );
};

export const Notification = ({ onClose, isOpen, notifyRef }) => {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('notify');
  const [inboxes, setInboxes] = useState();
  const [itemRemove, setItemRemove] = useState(false);
  const [hiddenModal, setHiddenModal] = useState(false);
  const [activeModalRemove, setActiveModalRemove] = useState(false);

  //** Effects */
  useEffect(() => {
    getInboxes();
    getHiddenModalStorage();
  }, []);

  //** Functions */
  const getInboxes = async () => {
    const resp = await inboxService.getInboxesPrivate();
    if (resp.success) {
      setInboxes(resp.data);
    }
  };

  const handleNotify = () => {
    setActiveTab('notify');
  };

  const handleRecruit = () => {
    setActiveTab('recruit');
  };

  const handleClickNotify = item => {
    if (item.action == 'popup') {
    } else {
      router.push(item.target_url ?? '#');
    }
  };

  const getHiddenModalStorage = () => {
    setHiddenModal(storage.getCache('hidden_confirm_delete_inboxes'));
  };

  return (
    <>
      <NotificationWrapper ref={notifyRef}>
        <NotificationTitleWrapper>
          <NotificationTitle
            onClick={handleNotify}
            className={activeTab == 'notify' ? 'active' : ''}
          >
            Thông báo <Badge>22</Badge>
          </NotificationTitle>

          <NotificationTitle
            onClick={handleRecruit}
            className={activeTab == 'recruit' ? 'active' : ''}
          >
            Ứng viên <Badge>5</Badge>
          </NotificationTitle>
        </NotificationTitleWrapper>

        {inboxes?.map((item, index) => (
          <NotifyItem
            item={item}
            key={index}
            setItemRemove={setItemRemove}
            hiddenModal={hiddenModal}
            activeTab={activeTab}
            handleClickNotify={handleClickNotify}
            setActiveModal={setActiveModalRemove}
          />
        ))}
      </NotificationWrapper>

      {!hiddenModal && (
        <ModalRemoveNotify
          isActive={activeModalRemove}
          setIsActive={setActiveModalRemove}
          itemRemove={itemRemove}
          getHiddenModalStorage={getHiddenModalStorage}
        />
      )}
    </>
  );
};
