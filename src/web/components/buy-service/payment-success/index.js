import { Button, ButtonVariant } from '@/components/common/form';
import {
  PaymentSuccessContainer,
  PaymentSuccessContent,
  PaymentSuccessImage,
  PaymentSuccessWrapper
} from '../style';
import Image from 'next/image';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import { Constant, Resources } from '@/resources';
import { useEffect } from 'react';
import { gaPurchase } from '@/utils/ga-checkout';
import { manageServices } from '@/services';
import queryString from 'query-string';

const PaymentSuccess = ({ classified, categoryConfig }) => {
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  const router = useRouter();
  const getItemFormLocal = JSON.parse(localStorage.getItem('event-purchase'));

  useEffect(async () => {
    if (getItemFormLocal && categoryConfig) {
      const hash = queryString.parse(location.hash, {
        parseNumbers: true
      });

      const paymentData = {
        amount: getItemFormLocal.amount,
        tran_code: hash?.tran_code || ''
      };

      const getDetailClassified = async () => {
        const resp = await manageServices.getClassifieds({
          classified_id: classified?.id,
          site_id: Constant.siteId
        });

        if (resp.success && resp.data?.length > 0) {
          gaPurchase(
            'purchase',
            categoryConfig,
            self,
            paymentData,
            resp.data[0],
            getItemFormLocal?.cart,
            getItemFormLocal.coupon
          );
          localStorage.removeItem('event-purchase');
        }
      };
      getDetailClassified();
    }
  }, [getItemFormLocal, categoryConfig]);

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
              Tin đăng <b>{classified?.id}</b> đã được hiển thị thành công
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
