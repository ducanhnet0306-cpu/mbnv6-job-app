import { useEffect, useState } from 'react';
import {
  CandidateContent,
  CandidateDetailWrapper,
  LeftColumn,
  RightColumn
} from './style';
import { invoiceServices, recruiterServices } from '@/services';
import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import queryString from 'query-string';
import { useRouter } from 'next/router';
import { BuyViewModal } from '@/components/view-candidate-payment/buy-view';
import { ConfirmViewModal } from '@/components/view-candidate-payment/confirm-view';
import { PaidInvoiceSuccessModal } from '@/components/view-candidate-payment/paid-invoice-success';
import { CloseIcon, ModalHeader } from '@/components/job-apply/style';
import { Button, ButtonVariant } from '@/components/common/form';
import { ModalFooter } from '@/components/common/jobseeker/view-profile/style';
import { toastUnimplementFeature } from '@/utils/common';

const ModalDetail = ({
  citiesConfig,
  detail,
  jobConfig,
  authorized,
  onReload,
  onClose,
  totalView
}) => {
  const router = useRouter();

  const [openBuyView, setOpenBuyView] = useState(false);
  const [openConfirmView, setOpenConfirmView] = useState(false);
  const [availableQuantity, setAvailableQuantity] = useState(0);
  const [openPaidInvoiceSuccess, setOpenPaidInvoiceSuccess] = useState(false);

  useEffect(() => {
    const hash = queryString.parse(location.hash, { parseNumbers: true });
    if (authorized && hash?.invoice_id) {
      checkPayment(hash.invoice_id);
    }
  }, [authorized]);

  const onRemovePaidInvoiceSuccess = () => {
    const hash = queryString.parse(location.hash, { parseNumbers: true });
    delete hash.invoice_id;
    router.replace(location.pathname, null, { shallow: true });
  };

  const checkPayment = async invoice_id => {
    const resp = await invoiceServices.getInvoice({ id: invoice_id });
    if (resp.success && resp.data.is_paid) {
      setOpenPaidInvoiceSuccess(true);
    }
    onRemovePaidInvoiceSuccess();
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
      onReload();
      toast.success('Hồ sơ đã hiển thị trong danh sách');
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
              <Button
                variant={ButtonVariant.solidBlue}
                onClick={toastUnimplementFeature}
              >
                <img
                  alt=""
                  src="/icons/candidate-message.svg"
                  width={20}
                  height={20}
                />
                <span>Nhắn tin</span>
              </Button>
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
                <span>Mua hồ sơ</span>
              </Button>
            )}
          </div>
        </ModalFooter>
      </CandidateDetailWrapper>

      {openBuyView && (
        <BuyViewModal
          onClose={() => setOpenBuyView(false)}
          backButtonTitle="Quay lại hồ sơ"
        />
      )}

      {openConfirmView && (
        <ConfirmViewModal
          quantity={availableQuantity}
          onConfirm={viewCandidate}
          onClose={() => setOpenConfirmView(false)}
          openConfirmView={openConfirmView}
        />
      )}

      {openPaidInvoiceSuccess && (
        <PaidInvoiceSuccessModal
          onClose={() => setOpenPaidInvoiceSuccess(false)}
        />
      )}
    </>
  );
};

export default ModalDetail;
