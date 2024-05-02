import { useEffect, useState } from 'react';
import {
  AvatarBackground,
  ContactBlock,
  ContactButton,
  ContactContent,
  DetailWrapper,
  GoodCandidateBadge,
  JobStatus,
  Loading,
  LockInput,
  MainInfo
} from './style';
import { jobseekerServices, recruiterServices } from '@/services';
import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { useRouter } from 'next/router';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { ConfirmViewModal } from '@/components/view-candidate-payment/confirm-view';
import { Button, ButtonVariant } from '@/components/common/form';
import {
  copyToClipboard,
  getCandidateStatus,
  getCoverBackgroundColor,
  toastUnimplementFeature
} from '@/utils/common';
import { toast } from 'react-toastify';
import Link from 'next/link';
import { FavoriteCandidateIcon } from '@/components/common';
import { getCandidateGA } from '@/utils/ga';
import NotEnoughView from '@/components/view-candidate-payment/not-enought-view';
import { UpdatedAndLocation } from '../listing/style';

const SidebarDetail = ({
  user_id,
  citiesConfig,
  jobConfig,
  authorized,
  onReload,
  totalView,
  isMobile
}) => {
  const router = useRouter();

  const [detail, setDetail] = useState({});
  const [openBuyView, setOpenBuyView] = useState(false);
  const [openConfirmView, setOpenConfirmView] = useState(false);
  const [loading, setLoading] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [isNotEnoughView, setIsNotEnoughView] = useState(false);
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
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const onCopy = (value, toastMsg) => {
    copyToClipboard(value);
    toast.info(toastMsg);
  };

  const trackingChatCandidate = () => {
    dataLayer.push({
      event: 'click_chat_candidate',
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const handleOpenNotEnoughView = () => {
    setIsNotEnoughView(false);
    setOpenBuyView(true);
  };

  const openChat = () => {
    window.open(
      Resources.pages.chat({
        user_id: detail.user_id,
        classified_id: 0
      })
    );
  };

  const onChat = () => {
    trackingChatCandidate();
    openChat();
  };

  const name = detail?.full_name?.trim().split(' ');
  const firstLetter = name?.[name?.length - 1].charAt(0);

  const renderButton = () => (
    <>
      {/* {detail.is_paid ? (
        <>
          <Button variant={ButtonVariant.solidBlue} onClick={onChat}>
            <img
              alt=""
              src="/icons/candidate-message.svg"
              width={20}
              height={20}
            />
            <span>Nhắn tin</span>
          </Button>
        </>
      ) : (
        <Button
          variant={ButtonVariant.solidBlue}
          onClick={onUnlockCandidate}
          disabled={loading || unlocking}
        >
          <img alt="" src="/icons/locked-white.svg" width={20} height={20} />
          <span>Mở khóa thông tin liên hệ</span>
        </Button>
      )} */}

      {/* <button className="favorite">
        <FavoriteCandidateIcon
          notLikeIcon="/icons/favorite-blue.svg"
          width={28}
          height={28}
          id={detail.user_id}
        />
      </button> */}

      <Button
        variant={ButtonVariant.solidBlue}
        onClick={onUnlockCandidate}
        disabled={loading || unlocking}
      >
        <img alt="" src="/icons/locked-white.svg" width={20} height={20} />
        <span>Mở khóa thông tin liên hệ</span>
      </Button>
    </>
  );

  const candidateStatus = getCandidateStatus(detail.is_ready);

  return (
    <>
      <DetailWrapper>
        {loading && (
          <Loading>
            <div className="block-spinner" />
          </Loading>
        )}

        <ContactBlock>
          <ContactContent>
            <div className="avatar">
              {detail.avatar ? (
                <img className="avatar" src={detail.avatar} alt="avatar" />
              ) : (
                <AvatarBackground
                  bgColor={getCoverBackgroundColor(detail.user_id)}
                >
                  <span>{firstLetter?.toUpperCase()}</span>
                </AvatarBackground>
              )}
              {detail.is_satisfied && (
                <GoodCandidateBadge>
                  <img src="/icons/good-candidate.svg" alt="" />
                  <span>Hồ sơ tốt</span>
                </GoodCandidateBadge>
              )}
            </div>

            <div className="contact-info">
              <div className="full-name">
                <Link
                  href={`${Resources.pages.candidates}/${detail.user_id}`}
                  target="_blank"
                >
                  {detail.full_name}
                </Link>

                <span className="verified">Đã xác thực</span>
              </div>

              <JobStatus
                icon={candidateStatus.icon}
                color={candidateStatus.color}
              >
                <span className="icon" />
                <span className="name">{candidateStatus.name}</span>
              </JobStatus>

              <UpdatedAndLocation
                updated={detail?.changed_at}
                citiesConfig={citiesConfig}
                locations={detail?.locations}
                isMobile={isMobile}
              />

              {detail.is_paid ? (
                <div className="input">
                  <LockInput
                    label="Số điện thoại"
                    value={detail.phone}
                    locked={!detail.is_paid}
                    verified
                    onCopy={() =>
                      onCopy(detail.phone, 'Đã sao chép số điện thoại')
                    }
                    icon="/icons/phone-black.svg"
                  />

                  <LockInput
                    label="Email"
                    value={detail.email}
                    locked={!detail.is_paid}
                    onCopy={() => onCopy(detail.email, 'Đã sao chép email')}
                    icon="/icons/email-black.svg"
                  />
                </div>
              ) : (
                <ContactButton>{renderButton()}</ContactButton>
              )}
            </div>
          </ContactContent>
        </ContactBlock>

        <MainInfo
          detail={detail}
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
        />
      </DetailWrapper>

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại hồ sơ"
          successCallback={onReload}
          totalView={totalView}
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

SidebarDetail.defaultProps = {
  onReload: () => void 0
};

export default SidebarDetail;
