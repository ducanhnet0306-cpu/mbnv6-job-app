import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { jobServices } from '@/services';
import { useEffect, useState } from 'react';
import { getCandidateGA } from '@/utils/ga';
import { BodyPopupCandidateApplied, ButtonWrapper, CallButton } from './style';
import { Resources } from '@/resources';

const PopupCandidateApplied = ({
  open,
  setOpen,
  id,
  citiesConfig,
  isMobile,
  updateRead,
  updateStatus,
  jobConfig,
  self,
  statusId,
  setStatusId
}) => {
  const [detail, setDetail] = useState({});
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
    const resp = await jobServices.getCandidateDetail({ id: candidateId });

    if (resp.success) {
      const result = resp.data;
      trackingViewCandidate(result);

      if (!result.is_read) {
        updateRead(id, candidateId);
      }
      setDetail(result);
      setStatusId(result.status_id);
      setLoading(false);
    } else {
      toast.error(resp.error?.message);
    }
  };

  const trackingCallCandidate = () => {
    dataLayer.push({
      event: 'click_call_candidate',
      user_id: self?.id ?? null,
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const trackingViewCandidate = () => {
    dataLayer.push({
      event: 'view_candidate',
      user_id: self?.id ?? null,
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const onChat = () => {
    trackingChatCandidate();
    openChat();
  };

  const trackingChatCandidate = () => {
    dataLayer.push({
      event: 'click_chat_candidate',
      user_id: self?.id ?? null,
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
            />
          }
        />
      )}
    </>
  );
};

export default PopupCandidateApplied;
