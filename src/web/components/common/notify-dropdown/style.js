import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant } from '@/resources';
import { inboxServices, jobServices } from '@/services';
import { TabContent, TabItem, TabWrapper } from '../notification/style';
import ModalRemoveNotify from '../notification/modal-remove';
import styled from 'styled-components';
import { useEffect, useState } from 'react';

export const DropdownWrapper = styled.div`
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

export const NotifyWrapper = styled.div`
  display: ${props => (props.show ? 'block' : 'none')};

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

const NotifyContainer = styled.div`
  background-color: #fff;
  margin-bottom: 40px;
`;

const TabIds = {
  notify: 'notify',
  candidate: 'recruit'
};

const limit = 5;
export const Notification = ({ showMenu, setShowMenu }) => {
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
    if (showMenu && authorized) {
      getInboxes();
      getHiddenModalStorage();
      getUnreads();
    }
  }, [authorized, showMenu]);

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
