import Popup, { PopupType } from '@/components/common/popup';
import { jobseekerServices, recruiterServices } from '@/services';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { ButtonWrapper, CallButton, CandidateContent, Loading } from './style';
import { useAppContext } from '@/context';
import { getCoverBackgroundColor } from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { getCandidateGA } from '@/utils/ga';
import { Constant, Resources } from '@/resources';
import { ConfirmViewModal } from '@/components/view-candidate-payment/confirm-view';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { storage } from '@/browser/storage';
import { useRouter } from 'next/router';
import {
  LeftColumn,
  RightColumn
} from '@/components/candidates-listing/modal-detail/style';

const SuggestionCandidateInfo = ({
  user_id,
  citiesConfig,
  jobConfig,
  authorized,
  onReload,
  onClose,
  totalView
}) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [detail, setDetail] = useState({});
  const [openBuyView, setOpenBuyView] = useState(false);
  const [openConfirmView, setOpenConfirmView] = useState(false);
  const [loading, setLoading] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [quantity, setQuantity] = useState(5);

  useEffect(() => {
    if (user_id) {
      getDetail(user_id);
    }
  }, [user_id]);

  const getDetail = async id => {
    setLoading(true);

    const resp = await jobseekerServices.getDetail({ id });
    if (resp.success) {
      setDetail(resp.data);
    } else {
      toast.error(resp.error.message);
    }

    setLoading(false);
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
    setUnlocking(true);

    const resp = await recruiterServices.unlockCandidate({
      jobseeker_id: detail.user_id
    });
    if (resp.success) {
      trackingViewCandidate();
      getDetail(user_id);
      onReload();
      toast.success('Mở khóa thông tin liên hệ thành công');
    } else {
      toast.error(resp.error.message);
    }

    setUnlocking(false);
  };

  const trackingViewCandidate = () => {
    dataLayer.push({
      event: 'view_candidate',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const trackingCallCandidate = () => {
    dataLayer.push({
      event: 'click_call_candidate',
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
      {detail.is_paid ? (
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
        <Button
          variant={ButtonVariant.solidBlue}
          onClick={onUnlockCandidate}
          disabled={loading || unlocking}
        >
          <img alt="" src="/icons/locked-white.svg" width={20} height={20} />
          <span>Mở khóa hồ sơ</span>
        </Button>
      )}
    </>
  );

  return (
    <>
      <Popup
        open
        onClose={onClose}
        scrollBody
        type={isMobile ? PopupType.subModal : PopupType.center}
        closeWhenClickOutside={openBuyView || openConfirmView ? false : true}
        width="552px"
        height={!isMobile && '640px'}
        headerConfig={{ title: 'Hồ sơ ứng viên' }}
        footer={renderFooter()}
        body={
          <>
            {loading ? (
              <Loading>
                <div className="block-spinner" />
              </Loading>
            ) : (
              <CandidateContent>
                <LeftColumn
                  detail={detail}
                  totalView={totalView}
                  bgColor={getCoverBackgroundColor(detail.user_id)}
                />

                <RightColumn
                  detail={detail}
                  citiesConfig={citiesConfig}
                  jobConfig={jobConfig}
                />
              </CandidateContent>
            )}
          </>
        }
      />

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại hồ sơ"
          successCallback={onReload}
          totalView={totalView}
          isSubModal
          quantity={quantity}
          setQuantity={setQuantity}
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

SuggestionCandidateInfo.defaultProps = {
  onReload: () => void 0
};

export default SuggestionCandidateInfo;
