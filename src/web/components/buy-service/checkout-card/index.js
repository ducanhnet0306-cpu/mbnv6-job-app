import {
  CartWrapper,
  PurchaseCart,
  PurchasePayment,
  PurchasePaymentContent,
  PurchasePaymentContentWrapper,
  PurchasePaymentWrapper,
  TotalPrice
} from './style';
import Image from 'next/image';
import { Button, ButtonVariant } from '@/components/common/form';
import { useAppContext } from '@/context';
import { toVND } from '@/utils/common';

const CheckoutCard = ({
  onOpenPayment,
  onClickCart,
  cart,
  loading,
  disabledPayment
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <PurchasePaymentWrapper>
      <PurchasePaymentContentWrapper>
        <PurchasePaymentContent>
          <PurchaseCart onClick={onClickCart}>
            <CartWrapper>
              {cart.items.length > 0 ? (
                <Image
                  src="/icons/cart-purchase.gif"
                  width={24}
                  height={24}
                  alt=""
                  className="cart-icon"
                />
              ) : (
                <Image
                  src="/icons/cart-purchase.svg"
                  width={22}
                  height={22}
                  alt=""
                />
              )}

              <p>{cart.items.length} sản phẩm</p>
            </CartWrapper>
            <Image
              src="/icons/chevron-down.svg"
              width={24}
              height={24}
              alt=""
            />
          </PurchaseCart>

          <PurchasePayment>
            <TotalPrice>
              <span>Tổng thanh toán</span>
              <p>{toVND(cart.total)}</p>
            </TotalPrice>
            <Button
              style={{ width: isMobile ? 'fit-content' : '160px' }}
              disabled={disabledPayment}
              variant={ButtonVariant.solidGreen}
              onClick={onOpenPayment}
              spinner={loading}
            >
              Thanh toán
            </Button>
          </PurchasePayment>
        </PurchasePaymentContent>
      </PurchasePaymentContentWrapper>
    </PurchasePaymentWrapper>
  );
};

CheckoutCard.defaultProps = {
  cart: { items: [] },
  onClickCart: () => void 0,
  onOpenPayment: () => void 0
};

export default CheckoutCard;
