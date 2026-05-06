import { inboxServices, jobServices } from '@/services';
import styled, { css } from 'styled-components';
import { Button } from '../form';

import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import { useMemo, useState } from 'react';
import LoginPopup from '../login-popup';
import { useRouter } from 'next/navigation';

export const NotifyContainer = styled.div`
  background-color: #fff;
`;

export const TabWrapper = styled.div`
  display: flex;
`;

const activeCss = css`
  border-color: var(--default);

  span.title {
    font-family: Arial;
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0px;
    text-align: left;

    color: var(--default);
  }
`;

const TabItemWrapper = styled.div`
  width: 50%;
  height: 48px;
  padding: 4px;
  display: flex;
  gap: 4px;
  align-items: center;
  justify-content: center;
  border-bottom: solid 2px #dadcdf;
  cursor: pointer;

  span.title {
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    color: #64646d;
  }

  ${props => props.active && activeCss}
`;

const Unread = styled.span`
  border-radius: 8px;
  border: solid 1px #bf1d28;
  color: #fff;
  padding: 0.5px 4px;
  background-color: #bf1d28;

  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
`;

export const TabItem = ({
  activeTab,
  id,
  title,
  onSelect,
  unread,
  has_new
}) => {
  return (
    <TabItemWrapper
      role="tab"
      active={activeTab === id}
      onClick={() => onSelect(id)}
    >
      <span className="title">{title}</span>
      {has_new && unread > 0 && <Unread>{unread}</Unread>}
    </TabItemWrapper>
  );
};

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
  flex: 1;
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
  &.icon-url {
    img {
      border-radius: 50%;
    }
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
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
  }
  .content {
    font-size: 12px;
    font-weight: 400;
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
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
  margin-left: auto;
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

  const isIconUrl = item?.code == Constant.notify.code.business_view_profile;

  const onClickNotiItem = async inbox => {
    if (item.is_read_only) {
      if (item.action === Constant.notify.action.openNewTab) {
        window.open(inbox.target_url);
      } else {
        router.push(inbox.target_url);
      }
    } else {
      const resp = await inboxServices.markInboxAsRead(inbox.id);
      if (resp.success) {
        onReload();

        const callback = () => {
          if (setShowMenu) setShowMenu(false);
        };

        onItemActionFired(inbox, callback);
      }
    }
  };

  const onItemActionFired = async (item, callback) => {
    if (item.code === Constant.notify.code.candidate_apply) {
      if (await checkCanViewCandidate(item)) {
        router.push(item.target_url);
        callback();
      }

      return;
    }

    if (item.action === Constant.notify.action.popup) {
    } else {
      router.push(item.target_url ?? '#');
    }
    callback();
  };

  const checkCanViewCandidate = async item => {
    const splitted = item.target_url.split('/');
    const candidateId = Number.parseInt(splitted[splitted.length - 1] || 0);
    if (candidateId > 0) {
      const resp = await jobServices.getCandidateDetail({ id: candidateId });
      if (resp.success) {
        return true;
      } else {
        toast.error(resp.error.message);
        return false;
      }
    }

    return false;
  };

  const removeInboxes = async id => {
    const resp = await inboxServices.deleteInbox(id);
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

  const iconSrc = useMemo(() => {
    if (isIconUrl) {
      return item.contact_content || '/images/inbox/ho-so-duoc-duyet.png';
    } else {
      const iconName = item.is_read ? `${item.code}-da-xem` : item.code;
      return `/images/inbox/${iconName}.png`;
    }
  }, [item, isIconUrl]);

  return (
    <NotifyItemWrapper read={item.is_read}>
      <div className="flex-middle">
        <NotifyItemMain onClick={() => onClickNotiItem(item)}>
          <NotifyIconWrapper>
            <NotifyIcon className={isIconUrl ? 'icon-url' : ''}>
              <img src={iconSrc} alt="" />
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
  .img-action-view {
    width: 1px;
    height: 1px;
  }
`;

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

  .empty {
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

const NeedAuthorized = ({ description, setOpenLogin, setReturnUrl }) => {
  const onLogin = () => {
    setOpenLogin(true);
    setReturnUrl(window.location.href);
  };

  return (
    <EmptyWrapper>
      <EmptyContent>
        <img alt="noti" src="/images/inbox/empty.png" />
        <EmptyDescription>
          <div>
            <div className="empty">Chưa có thông báo mới.</div>
            <p>{description}</p>
          </div>
        </EmptyDescription>
        <Button variant={'solidBlue'} onClick={onLogin}>
          Đăng nhập ngay
        </Button>
      </EmptyContent>
    </EmptyWrapper>
  );
};

const Emtpy = () => (
  <EmptyWrapper>
    <EmptyContent>
      <img alt="noti" src="/images/inbox/empty.png" />
      <EmptyDescription>
        <div>
          <div className="empty">Chưa có thông báo mới</div>
        </div>
      </EmptyDescription>
    </EmptyContent>
  </EmptyWrapper>
);
export const TabContent = ({
  id,
  activeTab,
  authorized,
  needAuthDescription,
  setItemRemove,
  hiddenModal,
  setActiveModalRemove,
  setShowMenu,
  onReload,
  data
}) => {
  const isEmpty = !data || data.items?.length === 0;
  const [openLogin, setOpenLogin] = useState(false);
  const [returnUrl, setReturnUrl] = useState('');

  return (
    <TabContentWrapper active={id === activeTab}>
      {id === activeTab && data?.action_view && (
        <div
          dangerouslySetInnerHTML={{ __html: data.action_view }}
          className="img-action-view"
        />
      )}
      {authorized ? (
        <>
          {isEmpty ? (
            <Emtpy />
          ) : (
            <>
              {data.items?.map((item, index) => (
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
            </>
          )}
        </>
      ) : (
        <NeedAuthorized
          description={needAuthDescription}
          setOpenLogin={setOpenLogin}
          setReturnUrl={setReturnUrl}
        />
      )}

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
        />
      )}
    </TabContentWrapper>
  );
};

export const PaginationWrapper = styled.div`
  padding: 16px 0 24px;
  display: flex;
  justify-content: center;
`;
