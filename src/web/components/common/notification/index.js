import { useEffect, useState } from 'react';
import {
  NotifyContainer,
  PaginationWrapper,
  TabContent,
  TabItem,
  TabWrapper
} from './style';
import { inboxServices } from '@/services';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { storage } from '@/browser/storage';
import ModalRemoveNotify from './modal-remove';
import { useRouter } from 'next/router';
import Pagination from '../pagination';
import { userAction } from '@/context/actions/user-action';

const TabIds = Constant.notify.tabId;
const Limit = 10;

const Notification = () => {
  const {
    state: {
      user: { authorized }
    },
    dispatch
  } = useAppContext();

  const router = useRouter();

  const [activeTab, setActiveTab] = useState(TabIds.common);
  const [commonInbox, setCommonInbox] = useState({ items: [], total: 0 });
  const [candidateInbox, setCandidateInbox] = useState({ items: [], total: 0 });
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
  const [latestPrivateInboxes, setLatestPrivateInboxes] = useState({});
  const [commonPagination, setCommonPagination] = useState({
    rowPerPage: Limit,
    totalRows: 0,
    page: 1
  });

  const [candidatePagination, setCandidatePagination] = useState({
    rowPerPage: Limit,
    totalRows: 0,
    page: 1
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
      getLatestPrivateInboxes();
    } else {
      getPublicInboxes();
    }
  }, [authorized]);

  const dispatchUnreadInbox = unread => {
    dispatch({ type: userAction.SET_UNREAD_INBOX, payload: { unread } });
  };

  const getPublicInboxes = async () => {
    const resp = await inboxServices.getLatestPublicInboxes();
    if (resp.success) {
      setCommonInbox(resp.data);
      dispatchUnreadInbox(resp.data.total);
    }
  };

  const getCommonInboxes = async data => {
    const resp = await inboxServices.getCommonInboxes(data);
    if (resp.success) {
      setCommonInbox(resp.data);
      setCommonPagination(prev => ({
        ...prev,
        totalRows: resp.data.total
      }));
    }
  };

  const getCandidateInboxes = async data => {
    const resp = await inboxServices.getCandidateInboxes(data);
    if (resp.success) {
      setCandidateInbox(resp.data);
      setCandidatePagination(prev => ({
        ...prev,
        totalRows: resp.data.total
      }));
    }
  };

  const getLatestPrivateInboxes = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();
    if (resp.success) {
      setLatestPrivateInboxes(resp.data);
      dispatchUnreadInbox(resp.data.total_unreads);
    }
  };

  const getHiddenModalStorage = () => {
    setHiddenModal(
      storage.getCache(Constant.storageKey.hiddenConfirmDeleteInboxModal)
    );
  };

  const onReloadCommon = () => {
    getLatestPrivateInboxes();
    // Check nếu là item cuối cùng và số trang > 1 thì sẽ back lại trang trước đó
    if (commonInbox.items?.length - 1 < 1 && commonPagination.page > 1) {
      onCommonPageChange(commonPagination.page - 1);
    } else {
      getCommonInboxes(commonQueries);
    }
  };

  const onReloadCandidate = () => {
    getLatestPrivateInboxes();
    // Check nếu là item cuối cùng và số trang > 1 thì sẽ back lại trang trước đó
    if (candidateInbox.items.length - 1 < 1 && candidatePagination.page > 1) {
      onCandidatePageChange(candidatePagination.page - 1);
    } else {
      getCandidateInboxes(candidateQueries);
    }
  };

  const onCandidatePageChange = newPage => {
    const newQueries = { ...candidateQueries, offset: (newPage - 1) * Limit };
    setCandidateQueries(newQueries);
    setCandidatePagination({ ...candidatePagination, page: newPage });
    getCandidateInboxes({ ...newQueries });
  };

  const onCommonPageChange = newPage => {
    const newQueries = { ...commonQueries, offset: (newPage - 1) * Limit };
    setCommonQueries(newQueries);
    setCommonPagination({ ...commonPagination, page: newPage });
    getCommonInboxes({ ...newQueries });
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
          unread={latestPrivateInboxes?.common?.total}
        />
        <TabItem
          title="Ứng viên"
          activeTab={activeTab}
          id={TabIds.candidate}
          onSelect={onSelectTab}
          unread={latestPrivateInboxes?.candidate?.total}
        />
      </TabWrapper>

      <TabContent
        id={TabIds.common}
        activeTab={activeTab}
        needAuthDescription="Những thông tin hoạt động và tin tức mới nhất trên tài khoản của bạn sẽ xuất hiện tại đây."
        authorized={authorized}
        hiddenModal={hiddenModal}
        setActiveModalRemove={setActiveModalRemove}
        setItemRemove={setItemRemove}
        onReload={onReloadCommon}
        data={commonInbox}
      />

      <TabContent
        id={TabIds.candidate}
        activeTab={activeTab}
        needAuthDescription="Vui lòng đăng nhập để nhận thông báo"
        authorized={authorized}
        hiddenModal={hiddenModal}
        setActiveModalRemove={setActiveModalRemove}
        setItemRemove={setItemRemove}
        onReload={onReloadCandidate}
        data={candidateInbox}
      />

      {activeTab === TabIds.common && commonInbox.total > Limit && (
        <PaginationWrapper>
          <Pagination
            pagination={commonPagination}
            onPageChange={onCommonPageChange}
            hasArrowTitle={false}
          />
        </PaginationWrapper>
      )}

      {activeTab === TabIds.candidate && candidateInbox.total > Limit && (
        <PaginationWrapper>
          <Pagination
            pagination={candidatePagination}
            onPageChange={onCandidatePageChange}
            hasArrowTitle={false}
          />
        </PaginationWrapper>
      )}

      {!hiddenModal && (
        <ModalRemoveNotify
          isActive={activeModalRemove}
          setIsActive={setActiveModalRemove}
          itemRemove={itemRemove}
          getHiddenModalStorage={getHiddenModalStorage}
          onReload={
            activeTab === TabIds.common ? onReloadCommon : onReloadCandidate
          }
        />
      )}
    </NotifyContainer>
  );
};

export default Notification;
