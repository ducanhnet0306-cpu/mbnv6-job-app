import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { Constant, Resources } from '@/resources';
import { inboxServices } from '@/services';
import { TabContent, TabItem, TabWrapper } from '../notification/style';
import ModalRemoveNotify from '../notification/modal-remove';
import styled from 'styled-components';
import { useEffect, useState } from 'react';

import { userAction } from '@/context/actions/user-action';
import { useRouter } from 'next/navigation';

export const DropdownWrapper = styled.div`
  position: relative;
`;

export const TopbarIcon = styled.span`
  position: relative;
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

export const NotifyWrapper = styled.div`
  display: ${props => (props.show ? 'block' : 'none')};

  position: absolute;
  right: 0;
  margin-top: 6px;
  z-index: 20;
  background-color: #fff;
  box-shadow: 0px 1px 4px 0px #00000033;
  width: 360px;
  height: 620px;
  border-radius: 16px;
  overflow: hidden;

  .scroll {
    overflow-y: auto;
    max-height: 531px;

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

export const NotiNum = styled.div`
  position: absolute;
  width: 20px;
  height: 16px;
  top: -3px;
  right: -3px;
  font-size: 10px;
  color: #ffffff;
  line-height: 15px;
  font-weight: 700;
  text-align: center;
  background-color: #bf1d28;
  border-radius: 8px;
  border: 1px solid #ffffff;
`;

const NotifyContainer = styled.div`
  background-color: #fff;
`;

const ViewMore = styled.div`
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-top: solid 1px #ecedef;
  cursor: pointer;
  position: absolute;
  bottom: 0;
  width: 100%;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #000;
  }
`;

const defaultInbox = {
  items: [],
  is_view_more: false,
  total: 0
};

const TabIds = Constant.notify.tabId;
export const Notification = ({ showMenu, setShowMenu }) => {
  const {
    state: {
      user: { authorized, inboxes }
    },
    dispatch
  } = useAppContext();

  const router = useRouter();

  const [activeTab, setActiveTab] = useState(TabIds.common);
  const [commonInbox, setCommonInbox] = useState({ ...defaultInbox });
  const [candidateInbox, setCandidateInbox] = useState({ ...defaultInbox });
  const [itemRemove, setItemRemove] = useState(false);
  const [hiddenModal, setHiddenModal] = useState(false);
  const [activeModalRemove, setActiveModalRemove] = useState(false);

  /** Effects */
  useEffect(() => {
    if (showMenu) {
      if (authorized) {
        setCommonInbox(inboxes?.common || defaultInbox);
        setCandidateInbox(inboxes?.candidate || defaultInbox);
        getHiddenModalStorage();
      } else {
        setCommonInbox(inboxes);
      }
    }
  }, [authorized, showMenu, router]);

  /** Functions */
  const dispatchUnreadInbox = unread => {
    dispatch({ type: userAction.SET_UNREAD_INBOX, payload: { unread } });
  };

  const getPrivateInboxes = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();
    if (resp.success && resp.data) {
      const { common, candidate } = resp.data;

      setCommonInbox(common || defaultInbox);
      setCandidateInbox(candidate || defaultInbox);
      dispatchUnreadInbox(resp.data.total_unreads);
      dispatchSetInboxes(resp.data);
    }
  };

  const getHiddenModalStorage = () => {
    setHiddenModal(
      storage.getCache(Constant.storageKey.hiddenConfirmDeleteInboxModal)
    );
  };

  const onSelectTab = tabId => setActiveTab(tabId);

  const onViewMoreCommonInboxes = () => {
    router.push(Resources.pages.notify);
    setShowMenu(false);
  };

  const onViewMoreCandidateInboxes = () => {
    router.push({
      pathname: Resources.pages.notify,
      query: { active: TabIds.candidate }
    });
    setShowMenu(false);
  };

  const dispatchSetInboxes = data => {
    dispatch({ type: userAction.SET_INBOXES, payload: data });
  };
  return (
    <>
      <NotifyContainer>
        <TabWrapper>
          <TabItem
            title="Thông báo"
            activeTab={activeTab}
            id={TabIds.common}
            onSelect={onSelectTab}
            unread={commonInbox.total}
            has_new={commonInbox?.has_new || false}
          />
          <TabItem
            title="Ứng viên"
            activeTab={activeTab}
            id={TabIds.candidate}
            onSelect={onSelectTab}
            unread={candidateInbox.total}
            has_new={candidateInbox?.has_new || false}
          />
        </TabWrapper>

        <div className="scroll">
          <TabContent
            id={TabIds.common}
            activeTab={activeTab}
            needAuthDescription="Những thông tin hoạt động và tin tức mới nhất trên tài khoản của bạn sẽ xuất hiện tại đây."
            authorized={authorized}
            hiddenModal={hiddenModal}
            setActiveModalRemove={setActiveModalRemove}
            setItemRemove={setItemRemove}
            onReload={getPrivateInboxes}
            data={commonInbox}
            setShowMenu={setShowMenu}
          />

          <TabContent
            id={TabIds.candidate}
            activeTab={activeTab}
            needAuthDescription="Vui lòng đăng nhập để nhận thông báo"
            authorized={authorized}
            hiddenModal={hiddenModal}
            setActiveModalRemove={setActiveModalRemove}
            setItemRemove={setItemRemove}
            setShowMenu={setShowMenu}
            onReload={getPrivateInboxes}
            data={candidateInbox}
          />
        </div>

        {activeTab === TabIds.common && commonInbox.is_view_more && (
          <ViewMore onClick={onViewMoreCommonInboxes}>
            <span>Xem thêm</span>
          </ViewMore>
        )}

        {activeTab === TabIds.candidate && candidateInbox.is_view_more && (
          <ViewMore onClick={onViewMoreCandidateInboxes}>
            <span>Xem thêm</span>
          </ViewMore>
        )}

        {!hiddenModal && (
          <ModalRemoveNotify
            isActive={activeModalRemove}
            setIsActive={setActiveModalRemove}
            itemRemove={itemRemove}
            getHiddenModalStorage={getHiddenModalStorage}
            onReload={getPrivateInboxes}
          />
        )}
      </NotifyContainer>
    </>
  );
};
