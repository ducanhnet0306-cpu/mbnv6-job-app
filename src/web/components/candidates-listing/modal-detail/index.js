import { useEffect, useRef, useState } from 'react';
import {
  ButtonWrapper,
  Buttons,
  CallButton,
  CandidateContent,
  LeftColumn,
  Loading,
  RightColumn
} from './style';
import { jobseekerServices, recruiterServices } from '@/services';
import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { useRouter } from 'next/router';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { ConfirmViewModal } from '@/components/view-candidate-payment/confirm-view';
import { Button, ButtonVariant } from '@/components/common/form';
import { toast } from 'react-toastify';
import { useAppContext } from '@/context';
import Popup, { PopupType } from '@/components/common/popup';
import { getCandidateGA } from '@/utils/ga';
import { getCoverBackgroundColor } from '@/utils/common';
import NotEnoughView from '@/components/view-candidate-payment/not-enought-view';

const ModalDetail = ({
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
  const [scrollOver, setScrollOver] = useState(false);
  const [isNotEnoughView, setIsNotEnoughView] = useState(false);
  const [quantity, setQuantity] = useState(5);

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
        setIsNotEnoughView(true);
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

  const handleOpenNotEnoughView = () => {
    setIsNotEnoughView(false);
    setOpenBuyView(true);
  };

  const renderButton = () => (
    <Buttons isFixed={scrollOver}>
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

  const onScroll = event => {
    const pinnedOffset = pinnedRef.current?.offsetTop;
    if (event.target.scrollTop > pinnedOffset) {
      setScrollOver(true);
    } else {
      setScrollOver(false);
    }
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
        <>{renderButton()}</>
      )}
    </>
  );

  const renderBody = () => {
    if (loading) {
      return (
        <Loading>
          <div className="block-spinner" />
        </Loading>
      );
    }

    if (!detail || Object.keys(detail).length === 0) {
      return null;
    }

    return (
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
    );
  };

  return (
    <>
      <Popup
        open
        onClose={onClose}
        scrollBody
        type={PopupType.subModal}
        closeWhenClickOutside={false}
        headerConfig={{ title: 'Hồ sơ ứng viên' }}
        footer={detail.is_paid && renderFooter()}
        onScrollBody={onScroll}
        body={renderBody()}
      />

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại hồ sơ"
          successCallback={onReload}
          totalView={totalView}
          isSubModal={true}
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

      {isNotEnoughView && (
        <NotEnoughView
          open={isNotEnoughView}
          onClose={() => setIsNotEnoughView(false)}
          isSubModal={true}
          handleOpenNotEnoughView={handleOpenNotEnoughView}
        />
      )}
    </>
  );
};

ModalDetail.defaultProps = {
  onReload: () => void 0
};

export default ModalDetail;
