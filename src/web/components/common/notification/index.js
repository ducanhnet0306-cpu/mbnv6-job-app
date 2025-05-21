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
import queryString from 'query-string';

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
  const pathname = router.pathname;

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

  // Khi click notification sẽ redirect qua trang khác =>
  // Khi back lại sẽ quay lại đúng thời điểm trước đó
  useEffect(() => {
    const hash = queryString.parse(location.hash, {
      parseNumbers: true
    });

    if (hash.tab === TabIds.common) {
      setActiveTab(hash.tab);
      setCommonPagination(prev => ({ ...prev, page: hash.page || 1 }));
    }

    if (hash.tab === TabIds.candidate) {
      setActiveTab(hash.tab);
      setCandidatePagination(prev => ({ ...prev, page: hash.page || 1 }));
    }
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
      dispatchSetInboxes(resp.data);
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
      dispatchSetInboxes(resp.data);
    }
  };

  const dispatchSetInboxes = data => {
    dispatch({ type: userAction.SET_INBOXES, payload: data });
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

    // Khi onPageChange sẽ lưu lại 'page' và 'tab' hiện tại
    router.push(
      {
        pathname: pathname,
        hash: queryString.stringify({ page: newPage, tab: TabIds.candidate })
      },
      null,
      { shallow: true }
    );
    window.scrollTo(0, 0);
  };

  const onCommonPageChange = newPage => {
    const newQueries = { ...commonQueries, offset: (newPage - 1) * Limit };
    setCommonQueries(newQueries);
    setCommonPagination({ ...commonPagination, page: newPage });
    getCommonInboxes({ ...newQueries });

    // Khi onPageChange sẽ lưu lại 'page' và 'tab' hiện tại
    router.push(
      {
        pathname: pathname,
        hash: queryString.stringify({ page: newPage, tab: TabIds.common })
      },
      null,
      { shallow: true }
    );
    window.scrollTo(0, 0);
  };

  const onSelectTab = tabId => {
    setActiveTab(tabId);

    // Khi onChangeTab sẽ lưu lại 'tab' hiện tại
    router.push(
      {
        pathname: pathname,
        hash: queryString.stringify({ tab: tabId })
      },
      null,
      { shallow: true }
    );
  };

  return (
    <NotifyContainer>
      <TabWrapper>
        <TabItem
          title="Thông báo"
          activeTab={activeTab}
          id={TabIds.common}
          onSelect={onSelectTab}
          unread={latestPrivateInboxes?.common?.total}
          has_new={latestPrivateInboxes?.common?.has_new || false}
        />
        <TabItem
          title="Ứng viên"
          activeTab={activeTab}
          id={TabIds.candidate}
          onSelect={onSelectTab}
          unread={latestPrivateInboxes?.candidate?.total}
          has_new={latestPrivateInboxes?.candidate?.has_new || false}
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
        data={{
          ...commonInbox,
          action_view: latestPrivateInboxes?.common?.action_view || ''
        }}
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
        data={{
          ...candidateInbox,
          action_view: latestPrivateInboxes?.candidate?.action_view || ''
        }}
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
