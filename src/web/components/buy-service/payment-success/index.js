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
import { Resources } from '@/resources';
import { useEffect } from 'react';
import { getServiceName } from '@/utils/common';

const PaymentSuccess = ({ classified }) => {
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  const router = useRouter();
  const getItemFormLocal = JSON.parse(localStorage.getItem('event-purchase'));

  useEffect(() => {
    if (getItemFormLocal) {
      const items = [];
      let index = 0;
      const customerType = self?.is_new ? 'new' : 'returning';

      getItemFormLocal?.cart?.map(item => {
        items.push({
          item_id: item.service_id,
          item_name: getServiceName(item.service_id),
          coupon: getItemFormLocal?.coupon ?? '',
          discount: item.discount ?? null,
          index: index++,
          item_category: 'Dịch vụ đăng tin',
          price: item.amount ?? 0,
          quantity: item.quantity ?? 0
        });
      });

      dataLayer.push({ ecommerce: null });
      dataLayer.push({
        event: 'purchase',
        ecommerce: {
          transaction_id: getItemFormLocal?.transaction_id ?? null,
          currency: 'VND',
          value: getItemFormLocal?.amount ?? 0,
          coupon: getItemFormLocal?.coupon ?? null,
          customer_type: customerType,
          items: items
        },
        customer_type: customerType,
        user_id: getItemFormLocal?.user_id ?? null,
        post_id: getItemFormLocal?.post_id ?? null
      });
      localStorage.removeItem('event-purchase');
    }
  }, [getItemFormLocal]);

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
