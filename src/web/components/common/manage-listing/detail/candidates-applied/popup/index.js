import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { jobServices, recruiterServices } from '@/services';
import React, { useEffect, useState } from 'react';
import { getCandidateGA } from '@/utils/ga';
import { toast } from 'react-toastify';
import { Constant, Resources } from '@/resources';
import { useRouter } from 'next/router';
import { BodyPopupCandidateApplied, ButtonWrapper, CallButton } from './style';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { ConfirmViewModal } from '@/components/view-candidate-payment/confirm-view';
import { storage } from '@/browser/storage';

const PopupCandidateApplied = ({
  open,
  setOpen,
  id,
  citiesConfig,
  isMobile,
  authorized,
  onReload,
  totalView,
  updateRead,
  updateStatus,
  jobConfig,
  self,
  statusId,
  setStatusId
}) => {
  const router = useRouter();

  const [detail, setDetail] = useState({});
  const [openBuyView, setOpenBuyView] = useState(false);
  const [openConfirmView, setOpenConfirmView] = useState(false);
  const [loading, setLoading] = useState(true);

  //-----------------Effects---------------------
  useEffect(() => {
    if (id) {
      getCandidateApplied(id);
    }
  }, [id]);

  //-----------------Functions---------------------
  const getCandidateApplied = async candidateId => {
    setLoading(true);
    const resp = await jobServices.getAppliedDetail(candidateId);

    if (resp.success) {
      const result = resp.data;
      trackingViewCandidate(result);

      if (!result.is_read) {
        updateRead(id, self.id);
      }
      setDetail(result);
      setStatusId(result.status_id);
      setLoading(false);
    }
  };

  const trackingCallCandidate = () => {
    dataLayer.push({
      event: 'click_call_candidate',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const trackingViewCandidate = () => {
    dataLayer.push({
      event: 'view_candidate',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const trackingUnlockCandidate = () => {
    dataLayer.push({
      event: 'unlock_candidate_profile',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const onUnlockCandidate = async () => {
    trackingUnlockCandidate();

    if (authorized) {
      if (totalView > 0) {
        const hiddenConfirmView = storage.getCache(
          Constant.storageKey.hiddenConfirmViewCandidate
        );
        if (hiddenConfirmView) {
          unlockCandidate();
        } else {
          setOpenConfirmView(true);
        }
      } else {
        setOpenBuyView(true);
      }
    } else {
      router.push(Resources.mbnPages.login(router.asPath));
    }
  };

  const unlockCandidate = async () => {
    const resp = await recruiterServices.unlockCandidate({
      jobseeker_id: detail.user_id
    });
    if (resp.success) {
      trackingViewCandidate();
      getCandidateApplied(id);
      onReload();
      toast.success('Mở khóa thông tin liên hệ thành công');
    } else {
      toast.error(resp.error.message);
    }
  };

  const onChat = () => {
    trackingChatCandidate();
    openChat();
  };

  const trackingChatCandidate = () => {
    dataLayer.push({
      event: 'click_chat_candidate',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const openChat = () => {
    window.open(
      Resources.pages.chat({
        user_id: detail.user_id,
        classified_id: 0
      })
    );
  };

  const renderFooter = () => (
    <>
      {detail && detail.is_paid ? (
        <ButtonWrapper>
          <Button variant={ButtonVariant.outline} onClick={onChat}>
            <img
              alt=""
              src="/icons/message-solid-blue.svg"
              width={20}
              height={20}
            />
            <span>Nhắn tin</span>
          </Button>

          {isMobile && (
            <CallButton onClick={trackingCallCandidate}>
              <a href={`tel:${detail.phone}`}>Gọi ngay</a>
            </CallButton>
          )}
        </ButtonWrapper>
      ) : (
        <Button variant={ButtonVariant.solidBlue} onClick={onUnlockCandidate}>
          <img alt="" src="/icons/locked-white.svg" width={20} height={20} />
          <span>Mở khóa hồ sơ</span>
        </Button>
      )}
    </>
  );

  return (
    <>
      {!loading && (
        <Popup
          open={open}
          closeWhenClickOutside={false}
          scrollBody={true}
          onClose={() => setOpen(false)}
          type={isMobile ? PopupType.subModal : PopupType.center}
          width="556px"
          height={!isMobile && '640px'}
          headerConfig={{ title: 'Hồ sơ ứng viên', hasClose: true }}
          footer={renderFooter()}
          body={
            <BodyPopupCandidateApplied
              detail={detail}
              citiesConfig={citiesConfig}
              updateStatus={updateStatus}
              jobConfig={jobConfig}
              statusId={statusId}
              totalView={totalView}
            />
          }
        />
      )}

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại hồ sơ"
          successCallback={onReload}
          totalView={totalView}
          isSubModal
        />
      )}

      {openConfirmView && (
        <ConfirmViewModal
          quantity={totalView}
          onConfirm={unlockCandidate}
          onClose={() => setOpenConfirmView(false)}
          openConfirmView={openConfirmView}
        />
      )}
    </>
  );
};

export default PopupCandidateApplied;
