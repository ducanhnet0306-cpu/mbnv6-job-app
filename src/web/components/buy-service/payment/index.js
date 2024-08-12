import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';

const Payment = ({ onBuy, cartItems }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const footer = (
    <Button variant={ButtonVariant.solidGreen} onClick={onBuy}>
      Thanh toán ngay
    </Button>
  );

  const body = <></>;

  return (
    <Popup
      open
      scrollBody
      closeWhenClickOutside={false}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      width="480px"
      headerConfig={{ title: 'Thanh toán' }}
      footer={footer}
      body={body}
    />
  );
};

Payment.defaultProps = {
  onBuy: () => void 0
};

export default Payment;
