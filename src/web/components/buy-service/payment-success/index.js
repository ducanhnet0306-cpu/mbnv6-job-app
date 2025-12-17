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

const PaymentSuccess = ({ classified, categoryConfig }) => {
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  const router = useRouter();

  useEffect(() => {
    const getItem = parseItemFromURL();
    if (getItem && categoryConfig) {
      const items = [];
      let index = 0;

      getItem?.cart?.map(item => {
        items.push({
          item_id: item?.service_id,
          item_name: item?.service_name,
          coupon: getItem?.coupon ?? '',
          discount: item?.discount ?? null,
          index: index++,
          item_category: 'Dịch vụ đăng tin',
          price: item?.amount ?? 0,
          quantity: item?.quantity ?? 0
        });
      });

      const getDetail = async () => {
        const resp = await manageServices.getClassifieds({
          classified_id: classified?.id,
          site_id: Constant.siteId
        });

        if (resp.success && resp.data?.length > 0) {
          gaPurchase(
            'purchase',
            categoryConfig,
            self,
            getItem,
            resp.data[0],
            items,
            getItem.coupon
          );
        }
      };

      getDetail();
    }
  }, [categoryConfig]);

  const parseItemFromURL = () => {
    if (typeof window === 'undefined') return null;

    const params = new URLSearchParams(window.location.search);

    const data = {
      amount: parseInt(params.get('amount')) || 0,
      cart: decodeCartFromURL(params.get('cart')) || [],
      coupon: params.get('coupon') || '',
      post_id: parseInt(params.get('post_id')) || 0,
      transaction_id: params.get('transaction_id') || '',
      user_id: parseInt(params.get('user_id')) || 0
    };

    return data;
  };

  const decodeCartFromURL = encodedString => {
    try {
      const decoded = decodeURIComponent(encodedString);
      return JSON.parse(decoded);
    } catch (error) {
      return null;
    }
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
