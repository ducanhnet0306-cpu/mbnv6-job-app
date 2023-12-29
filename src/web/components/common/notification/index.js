import { useEffect, useState } from 'react';
import { NotifyContainer, TabContent, TabItem, TabWrapper } from './style';
import { inboxServices, jobServices } from '@/services';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { storage } from '@/browser/storage';
import ModalRemoveNotify from './modal-remove';
import { userAction } from '@/context/actions/user-action';
import { useRouter } from 'next/router';

const TabIds = Constant.notify.tabId;
const Limit = 10;

const Notification = ({ setShowMenu }) => {
  const {
    state: {
      user: { authorized, self, unread }
    }
  } = useAppContext();

  const router = useRouter();

  const [activeTab, setActiveTab] = useState(TabIds.common);
  const [commonInbox, setCommonInbox] = useState([]);
  const [candidateInbox, setCandidateInbox] = useState([]);
  const [itemRemove, setItemRemove] = useState(false);
  const [hiddenModal, setHiddenModal] = useState(false);
  const [activeModalRemove, setActiveModalRemove] = useState(false);
  const [commonQueries, setCommonQueries] = useState({
    offset: 0,
    limit: Limit
  });
  const [candidateQueries, setCandidateQueries] = useState({
    offset: 0,
    limit: Limit
  });

  useEffect(() => {
    const { active } = router.query;
    if (active === TabIds.candidate) {
      setActiveTab(TabIds.candidate);
    } else {
      setActiveTab(TabIds.common);
    }

    getHiddenModalStorage();
  }, []);

  useEffect(() => {
    if (authorized) {
      getCommonInboxes(commonQueries);
      getCandidateInboxes(candidateQueries);
    } else {
      getPublicInboxes();
    }
  }, [authorized]);

  const getPublicInboxes = async () => {
    const resp = await inboxServices.getLatestPublicInboxes();
    if (resp.success) {
      setCommonInbox(resp.data);
    }
  };

  const getCommonInboxes = async data => {
    const resp = await inboxServices.getCommonInboxes(data);
    if (resp.success) {
      setCommonInbox(resp.data);
    }
  };

  const getCandidateInboxes = async data => {
    const resp = await inboxServices.getCandidateInboxes(data);
    if (resp.success) {
      setCandidateInbox(resp.data);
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
          id={TabIds.common}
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
        id={TabIds.common}
        activeTab={activeTab}
        items={commonInbox}
        needAuthDescription="Những thông tin hoạt động và tin tức mới nhất trên tài khoản của bạn sẽ xuất hiện tại đây."
        authorized={authorized}
        hiddenModal={hiddenModal}
        setActiveModalRemove={setActiveModalRemove}
        setItemRemove={setItemRemove}
        onReload={getCommonInboxes}
      />
      <TabContent
        id={TabIds.candidate}
        activeTab={activeTab}
        items={candidateInbox}
        needAuthDescription="Vui lòng đăng nhập để nhận thông báo"
        authorized={authorized}
        hiddenModal={hiddenModal}
        setActiveModalRemove={setActiveModalRemove}
        setItemRemove={setItemRemove}
        setShowMenu={setShowMenu}
        onReload={getCandidateInboxes}
      />

      {!hiddenModal && (
        <ModalRemoveNotify
          isActive={activeModalRemove}
          setIsActive={setActiveModalRemove}
          itemRemove={itemRemove}
          getHiddenModalStorage={getHiddenModalStorage}
          onReload={
            activeTab === TabIds.common ? getCommonInboxes : getCandidateInboxes
          }
        />
      )}
    </NotifyContainer>
  );
};

export default Notification;
