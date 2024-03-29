import React, { useEffect, useState } from 'react';
import {
  CandidatesListMobile,
  CandidatesListPC,
  CandidatesTabsWrapper,
  TitleCandidatesTabs,
  TitleCandidatesTabsWrapper
} from '../style';
import { CandidatesMoreList } from '../../style';
import { Button, ButtonVariant } from '@/components/common/form';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import queryString from 'query-string';
import {
  commonServices,
  jobServices,
  recruiterServices,
  userServices
} from '@/services';
import { toast } from 'react-toastify';
import PopupCandidateApplied from './popup';
import { userAction } from '@/context/actions/user-action';

const CandidatesApplied = ({
  citiesConfig,
  jobConfig,
  data,
  classifiedId,
  self,
  isMobile,
  authorized,
  dispatch,
  fetchAfterChangeStatus
}) => {
  const router = useRouter();

  const [isOpenPopup, setIsOpenPopup] = useState(false);
  const [candidateId, setCandidateId] = useState(0);
  const [totalView, setTotalView] = useState(0);
  const [statusId, setStatusId] = useState(1);

  //----------------------Effects----------------------
  useEffect(() => {
    if (authorized) {
      getTotalView();
    }
  }, [authorized]);

  //----------------------Functions----------------------
  const clickMore = () => {
    const params = {
      classified_id: classifiedId,
      page: 1,
      site_id: 3,
      limit: 20
    };
    router.push({
      pathname: Resources.pages.appliedCandidates,
      search: queryString.stringify(params)
    });
  };

  const updateRead = async (recruiterId, jobSeekerId) => {
    const params = {
      id: jobSeekerId,
      recruiter_id: recruiterId
    };

    const resp = await jobServices.updateRead(params);
    if (resp.success) {
      getBadge();
    }
  };

  const getBadge = async () => {
    const resp = await jobServices.getUnread();
    if (resp.success) {
      dispatch({
        type: userAction.SET_UNREAD,
        payload: { data: resp.data.total }
      });
    }
  };

  const updateStatus = async (statusId, recruiterId, jobSeekerId) => {
    const params = {
      id: jobSeekerId,
      recruiter_id: recruiterId,
      status_id: statusId
    };

    const resp = await jobServices.updateStatus(params);

    if (resp.success) {
      toast.success('Đã thay đổi trạng thái hồ sơ.');
      fetchAfterChangeStatus(classifiedId);
      setStatusId(statusId);
    }
  };

  const getTotalView = async () => {
    const resp = await recruiterServices.getAvailableQuantity();
    if (resp.success) {
      setTotalView(resp.data.total);
    }
  };

  const getAccount = async () => {
    const resp = await userServices.getAccount();
    if (resp.success) {
      dispatch({
        type: userAction.SET_ACCOUNT,
        payload: { account: resp.data }
      });
    }
  };

  const onPaymentSuccess = () => {
    getTotalView();
    getAccount();
  };

  return (
    <CandidatesTabsWrapper>
      <TitleCandidatesTabsWrapper>
        <TitleCandidatesTabs className="candidate">
          Ứng viên
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="job-types">
          Ngành nghề
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="info">
          Thông tin liên hệ
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="status">Trạng thái</TitleCandidatesTabs>
      </TitleCandidatesTabsWrapper>

      {data &&
        data.map(item => (
          <>
            {isMobile ? (
              <CandidatesListMobile
                item={item}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
                self={self}
                updateStatus={updateStatus}
                setIsOpenPopup={setIsOpenPopup}
                setCandidateId={setCandidateId}
              />
            ) : (
              <CandidatesListPC
                item={item}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
                self={self}
                updateStatus={updateStatus}
                setIsOpenPopup={setIsOpenPopup}
                setCandidateId={setCandidateId}
              />
            )}
          </>
        ))}

      {isOpenPopup && (
        <PopupCandidateApplied
          open={isOpenPopup}
          setOpen={setIsOpenPopup}
          id={candidateId}
          citiesConfig={citiesConfig}
          authorized={authorized}
          isMobile={isMobile}
          onReload={onPaymentSuccess}
          totalView={totalView}
          updateRead={updateRead}
          updateStatus={updateStatus}
          jobConfig={jobConfig}
          self={self}
          statusId={statusId}
          setStatusId={setStatusId}
        />
      )}

      {data?.length > 0 && (
        <CandidatesMoreList mobile={isMobile}>
          {!isMobile ? (
            <>
              <Button variant={ButtonVariant.ghost} onClick={clickMore}>
                <span>Tất cả hồ sơ</span>
                <img src="/icons/quick-view-blue.svg" alt="" />
              </Button>{' '}
            </>
          ) : (
            <button onClick={clickMore}>
              <span>Tất cả hồ sơ</span>
              <img src="/icons/quick-view-blue.svg" alt="" />
            </button>
          )}
        </CandidatesMoreList>
      )}
    </CandidatesTabsWrapper>
  );
};

export default CandidatesApplied;
