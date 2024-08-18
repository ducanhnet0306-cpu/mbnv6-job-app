import { Button, ButtonVariant } from '@/components/common/form';
import {
  LoadingWrapper,
  PaymentSuccessContainer,
  PaymentSuccessContent,
  PaymentSuccessImage,
  PaymentSuccessWrapper
} from '../style';
import Image from 'next/image';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { useEffect, useState } from 'react';
import { invoiceServices } from '@/services';
import { toast } from 'react-toastify';

const PaymentSuccess = ({ invoice_id }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const router = useRouter();

  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (invoice_id) {
      getInvoice(invoice_id);
    }
  }, [invoice_id]);

  const getInvoice = async id => {
    setLoading(true);

    const resp = await invoiceServices.getInvoice({ id });
    if (resp.success) {
      setInvoice(resp.data);
    } else {
      toast.error(resp.error?.message);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <LoadingWrapper>
        <div className="block-spinner" />
      </LoadingWrapper>
    );
  }

  if (!invoice || !invoice.is_paid) {
    return null;
  }

  return (
    <>
      <PaymentSuccessContainer>
        <PaymentSuccessWrapper>
          <PaymentSuccessImage>
            <Image src="/images/buy-service/payment-success.png" alt="" fill />
          </PaymentSuccessImage>
          <PaymentSuccessContent>
            <p>Cảm ơn bạn đã mua dịch vụ</p>
            <p>
              Tin đăng <b>{invoice.classified_id}</b> đã được hiển thị thành
              công
            </p>
          </PaymentSuccessContent>
        </PaymentSuccessWrapper>

        <Button
          variant={ButtonVariant.solidDarker}
          style={{ width: isMobile ? '270px' : '320px' }}
          onClick={() => router.push(Resources.pages.manageListing)}
        >
          Đến trang quản lý tin
        </Button>
      </PaymentSuccessContainer>
    </>
  );
};

export default PaymentSuccess;
