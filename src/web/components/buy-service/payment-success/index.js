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

const PaymentSuccess = ({ classified }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const router = useRouter();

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
