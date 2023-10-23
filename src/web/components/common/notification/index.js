import { useEffect, useState } from 'react';
import { NotifyContainer, TabContent, TabItem, TabWrapper } from './style';
import { inboxServices } from '@/services';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { storage } from '@/browser/storage';
import ModalRemoveNotify from './modal-remove';

const TabIds = {
  notify: 'notify',
  candidate: 'recruit'
};

const Notification = () => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  const [activeTab, setActiveTab] = useState(TabIds.notify);
  const [commonInboxes, setCommonInboxes] = useState([]);
  const [candidateInboxes, setCandidateInboxes] = useState([]);
  const [itemRemove, setItemRemove] = useState(false);
  const [hiddenModal, setHiddenModal] = useState(false);
  const [activeModalRemove, setActiveModalRemove] = useState(false);

  useEffect(() => {
    if (authorized) {
      getInboxes();
      getHiddenModalStorage();
    }
  }, [authorized]);

  const getInboxes = async () => {
    const resp = await inboxServices.getInboxesPrivate({
      id: self.id,
      offset: 0,
      limit: 10
    });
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
        />
      </TabWrapper>

      <TabContent
        id={TabIds.notify}
        activeTab={activeTab}
        items={commonInboxes}
        needAuthDescription="Những thông tin hoạt động và tin tức mới nhất trên tài khoản của bạn sẽ xuất hiện tại đây."
        authorized={authorized}
        hiddenModal={hiddenModal}
        setActiveModalRemove={setActiveModalRemove}
        setItemRemove={setItemRemove}
      />
      <TabContent
        id={TabIds.candidate}
        activeTab={activeTab}
        items={candidateInboxes}
        needAuthDescription="Vui lòng đăng nhập để nhận thông báo"
        authorized={authorized}
        hiddenModal={hiddenModal}
        setActiveModalRemove={setActiveModalRemove}
        setItemRemove={setItemRemove}
      />

      {!hiddenModal && (
        <ModalRemoveNotify
          isActive={activeModalRemove}
          setIsActive={setActiveModalRemove}
          itemRemove={itemRemove}
          getHiddenModalStorage={getHiddenModalStorage}
        />
      )}
    </NotifyContainer>
  );
};

export default Notification;
