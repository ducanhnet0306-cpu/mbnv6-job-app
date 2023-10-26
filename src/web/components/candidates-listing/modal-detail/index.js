import { useEffect, useState } from 'react';
import {
  ButtonWrapper,
  CandidateContent,
  CandidateDetailWrapper,
  LeftColumn,
  RightColumn
} from './style';
import { jobseekerServices, recruiterServices } from '@/services';
import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { useRouter } from 'next/router';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { ConfirmViewModal } from '@/components/view-candidate-payment/confirm-view';
import { CloseIcon, ModalHeader } from '@/components/job-apply/style';
import { Button, ButtonVariant } from '@/components/common/form';
import { ModalFooter } from '@/components/common/jobseeker/view-profile/style';
import { toastUnimplementFeature } from '@/utils/common';
import { toast } from 'react-toastify';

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

  const [detail, setDetail] = useState({});
  const [openBuyView, setOpenBuyView] = useState(false);
  const [openConfirmView, setOpenConfirmView] = useState(false);

  useEffect(() => {
    if (user_id) {
      getDetail(user_id);
    }
  }, [user_id]);

  const getDetail = async id => {
    const resp = await jobseekerServices.getDetail({ id });
    if (resp.success) {
      setDetail(resp.data);
    } else {
      toast.error(resp.error.message);
    }
  };

  const onUnlockCandidate = async () => {
    if (authorized) {
      if (totalView > 0) {
        const hiddenConfirmView = storage.getCache(
          Constant.storageKey.hiddenConfirmViewCandidate
        );
        if (hiddenConfirmView) {
          viewCandidate();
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

  const viewCandidate = async () => {
    const resp = await recruiterServices.viewCandidate({
      jobseeker_id: detail.user_id
    });
    if (resp.success) {
      getDetail(user_id);
      onReload();
      toast.success('Mở khóa thông tin liên hệ thành công');
    }
  };

  return (
    <>
      <CandidateDetailWrapper>
        <ModalHeader>
          <span />
          <h6>Hồ sơ ứng viên</h6>
          <CloseIcon onClick={onClose} />
        </ModalHeader>

        <CandidateContent>
          <LeftColumn detail={detail} totalView={totalView} />

          <RightColumn
            detail={detail}
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
          />
        </CandidateContent>

        <ModalFooter>
          <div className="buy-button">
            {detail.is_paid ? (
              <ButtonWrapper>
                <Button
                  variant={ButtonVariant.outline}
                  onClick={toastUnimplementFeature}
                >
                  <img
                    alt=""
                    src="/icons/message-solid-blue.svg"
                    width={20}
                    height={20}
                  />
                  <span>Nhắn tin</span>
                </Button>

                <Button
                  variant={ButtonVariant.solidBlue}
                  onClick={toastUnimplementFeature}
                >
                  <img
                    alt=""
                    src="/icons/phone-white.svg"
                    width={20}
                    height={20}
                  />
                  <span>Gọi ngay</span>
                </Button>
              </ButtonWrapper>
            ) : (
              <Button
                variant={ButtonVariant.solidBlue}
                onClick={onUnlockCandidate}
              >
                <img
                  alt=""
                  src="/icons/locked-white.svg"
                  width={20}
                  height={20}
                />
                <span>Mở khóa hồ sơ</span>
              </Button>
            )}
          </div>
        </ModalFooter>
      </CandidateDetailWrapper>

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại hồ sơ"
          successCallback={onReload}
          totalView={totalView}
        />
      )}

      {openConfirmView && (
        <ConfirmViewModal
          quantity={totalView}
          onConfirm={viewCandidate}
          onClose={() => setOpenConfirmView(false)}
          openConfirmView={openConfirmView}
        />
      )}
    </>
  );
};

ModalDetail.defaultProps = {
  onReload: () => void 0
};

export default ModalDetail;
