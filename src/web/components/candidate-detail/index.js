import { useEffect, useState } from 'react';
import { Breadcrumb, SplitLine } from '../common';
import {
  CandidateContent,
  CandidateDetailContainer,
  CandidateDetailWrapper,
  LeftColumn,
  RightColumn
} from './style';
import { invoiceServices, recruiterServices } from '@/services';
import { BuyViewModal } from '../view-candidate-payment/buy-view';
import { storage } from '@/browser/storage';
import { Constant, Resources } from '@/resources';
import { ConfirmViewModal } from '../view-candidate-payment/confirm-view';
import queryString from 'query-string';
import { PaidInvoiceSuccessModal } from '../view-candidate-payment/paid-invoice-success';
import { useRouter } from 'next/router';
import { useAppContext } from '@/context';
import { getCandidateGA } from '@/utils/ga';
import { AccountNavigator } from '../account/style';
import ResumeForm from '../common/resume-form';
import { friendlyCandidateUrl } from '@/utils/candidate';
import { toast } from 'react-toastify';
import LoginPopup from '../common/login-popup';

const CandidateDetail = ({
  citiesConfig,
  detail,
  jobConfig,
  authorized,
  onReload
}) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  const [openBuyView, setOpenBuyView] = useState(false);
  const [openConfirmView, setOpenConfirmView] = useState(false);
  const [availableQuantity, setAvailableQuantity] = useState(0);
  const [openPaidInvoiceSuccess, setOpenPaidInvoiceSuccess] = useState(false);
  const [quantity, setQuantity] = useState(5);
  const [openLogin, setOpenLogin] = useState(false);
  const [returnUrl, setReturnUrl] = useState('');

  useEffect(() => {
    const hash = queryString.parse(location.hash, { parseNumbers: true });
    if (authorized && hash?.invoice_id) {
      checkPayment(hash.invoice_id);
    }

    if (authorized) {
      getAvailableQuantity();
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
      const quantity = await getAvailableQuantity();
      if (quantity > 0) {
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
      setOpenLogin(true);
      setReturnUrl(window.location.href);
    }
  };

  const getAvailableQuantity = async () => {
    const resp = await recruiterServices.getAvailableQuantity();

    if (resp.success) {
      setAvailableQuantity(resp.data.total);
      return resp.data.total;
    }

    return 0;
  };

  const unlockCandidate = async () => {
    const resp = await recruiterServices.unlockCandidate({
      jobseeker_id: detail.user_id
    });
    if (resp.success) {
      trackingViewCandidate();
      onReload();
      toast.success('Mở khóa thông tin liên hệ thành công');
    } else {
      toast.error(resp.error.message);
    }
  };

  const trackingViewCandidate = () => {
    dataLayer.push({
      event: 'view_candidate',
      user_id: self?.id ?? null,
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  const onBack = () => {
    router.push(Resources.pages.candidates);
  };

  return (
    <>
      <AccountNavigator
        title="Chi tiết hồ sơ"
        btnLeft={true}
        btnRight={() => <></>}
        onPrev={onBack}
      />

      <CandidateDetailContainer>
        <CandidateDetailWrapper>
          <Breadcrumb
            data={[
              { url: '/', name: 'Trang chủ' },
              { url: Resources.pages.candidates, name: 'Ứng viên' },
              {
                url: `${friendlyCandidateUrl(
                  detail.full_name,
                  detail.user_id
                )}`,
                name: 'Chi tiết hồ sơ'
              }
            ]}
            layoutStyle={Constant.layout.style.common}
          />

          <CandidateContent>
            <LeftColumn
              detail={detail}
              citiesConfig={citiesConfig}
              onUnlockCandidate={onUnlockCandidate}
              totalView={availableQuantity}
              isMobile={isMobile}
              setOpenLogin={setOpenLogin}
              setReturnUrl={setReturnUrl}
            />

            <RightColumn
              detail={detail}
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
            />
          </CandidateContent>
          {isMobile && (
            <ResumeForm
              setOpenLogin={setOpenLogin}
              setReturnUrl={setReturnUrl}
            />
          )}

          <SplitLine heightMobile={16} heightDesktop={24} />
        </CandidateDetailWrapper>

        {openBuyView && (
          <BuyViewModal
            onClose={() => setOpenBuyView(false)}
            backButtonTitle="Quay lại hồ sơ"
            totalView={availableQuantity}
            successCallback={getAvailableQuantity}
            quantity={quantity}
            setQuantity={setQuantity}
          />
        )}

        {openConfirmView && (
          <ConfirmViewModal
            quantity={availableQuantity}
            onConfirm={unlockCandidate}
            onClose={() => setOpenConfirmView(false)}
            openConfirmView={openConfirmView}
          />
        )}

        {openPaidInvoiceSuccess && (
          <PaidInvoiceSuccessModal
            onClose={() => setOpenPaidInvoiceSuccess(false)}
            isMobile={isMobile}
          />
        )}

        {openLogin && (
          <LoginPopup
            open={openLogin}
            setOpen={setOpenLogin}
            returnUrl={returnUrl}
          />
        )}
      </CandidateDetailContainer>
    </>
  );
};

export default CandidateDetail;
