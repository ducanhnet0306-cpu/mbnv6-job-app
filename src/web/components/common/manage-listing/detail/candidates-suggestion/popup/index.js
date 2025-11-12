import Popup, { PopupType } from '@/components/common/popup';
import { jobseekerServices, recruiterServices } from '@/services';
import { useEffect, useRef, useState } from 'react';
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
import { Buttons } from '@/components/listing/modal-detail/style';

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
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  const [detail, setDetail] = useState({});
  const [openBuyView, setOpenBuyView] = useState(false);
  const [openConfirmView, setOpenConfirmView] = useState(false);
  const [loading, setLoading] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [quantity, setQuantity] = useState(5);
  const [scrollOver, setScrollOver] = useState(false);

  const pinnedRef = useRef();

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
      user_id: self?.id ?? null,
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
      user_id: self?.id ?? null,
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const trackingCallCandidate = () => {
    dataLayer.push({
      event: 'click_call_candidate',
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

  const onScroll = event => {
    const pinnedOffset = pinnedRef.current?.offsetTop;
    if (event.target.scrollTop > pinnedOffset) {
      setScrollOver(true);
    } else {
      setScrollOver(false);
    }
  };

  const renderButton = () => (
    <Buttons>
      <Button
        variant={ButtonVariant.solidBlue}
        onClick={onUnlockCandidate}
        disabled={loading || unlocking}
      >
        <img alt="" src="/icons/locked-white.svg" width={20} height={20} />
        <span>Mở khóa thông tin liên hệ</span>
      </Button>
    </Buttons>
  );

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
        <>{renderButton()}</>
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
        closeWhenClickOutside={false}
        width="552px"
        height={!isMobile && '640px'}
        headerConfig={{ title: 'Hồ sơ ứng viên' }}
        onScrollBody={onScroll}
        footer={detail.is_paid && renderFooter()}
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
                  citiesConfig={citiesConfig}
                  renderButton={renderButton}
                  pinnedRef={pinnedRef}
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
