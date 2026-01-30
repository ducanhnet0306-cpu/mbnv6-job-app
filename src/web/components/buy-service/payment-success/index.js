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

  useEffect(() => {
    if (!categoryConfig) return;

    const eventPurchase = getEventPurchaseData();
    if (!eventPurchase) return;

    let isMounted = true;

    const processEventPurchase = async () => {
      try {
        const hash = parseHashParams(location.hash);

        const paymentData = {
          amount: eventPurchase.amount,
          tran_code: hash?.tran_code || ''
        };

        // Fetch classified details
        const resp = await manageServices.getClassifieds({
          classified_id: classified?.id,
          site_id: Constant.siteId
        });

        // Check nếu component đã unmount
        if (!isMounted) return;

        // Process successful response
        if (resp.success && resp.data?.length > 0) {
          gaPurchase(
            'purchase',
            categoryConfig,
            self,
            paymentData,
            resp.data[0],
            eventPurchase.cart,
            eventPurchase.coupon
          );
          setTimeout(() => {
            localStorage.removeItem('event-purchase');
          }, 5000);
        }
      } catch (error) {
        if (!isMounted) return;
      }
    };

    processEventPurchase();

    // Cleanup function
    return () => {
      isMounted = false;
    };
  }, [categoryConfig, classified?.id, location.hash]);

  const getEventPurchaseData = () => {
    try {
      const data = localStorage.getItem('event-purchase');
      return data ? JSON.parse(data) : null;
    } catch (error) {
      return null;
    }
  };

  const parseHashParams = locationHash => {
    return queryString.parse(locationHash);
  };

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
