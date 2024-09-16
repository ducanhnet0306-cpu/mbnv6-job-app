import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import {
  CartWrapper,
  DisplayServiceItem,
  Divider,
  EmptyCart,
  OtherService,
  ServiceWrapper
} from './style';
import { Constant } from '@/resources';
import { Fragment, memo } from 'react';
import { CheckoutRegion } from './checkout-region';

const Cart = ({
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClose,
  serviceSettings,
  services,
  onOpenServiceDetail,
  onOpenCoupon,
  onOpenPayment,
  hasCoupon,
  classified,
  invalidServiceIds,
  disabledPayment
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const displayPrice = cart.items.find(
    item => item.service_id === Constant.serviceIds.display
  );
  const otherPrices = cart.items.filter(
    item => item.service_id !== Constant.serviceIds.display
  );

  const emptyCart = (
    <EmptyCart>
      <div className="content">
        <img src="/images/buy-service/empty-cart.png" alt="empty cart" />
        <p>
          Chọn thêm các dịch vụ phù hợp với tin đăng để đạt hiệu quả tuyển dụng.
        </p>
      </div>
    </EmptyCart>
  );

  const serviceList = (
    <ServiceWrapper>
      {displayPrice && (
        <DisplayServiceItem
          price={displayPrice}
          serviceSetting={serviceSettings.displays?.[0]}
          onChange={onAddToCart}
          onRemove={onRemoveFromCart}
          classified={classified}
        />
      )}

      {displayPrice && otherPrices.length > 0 && <Divider />}

      {otherPrices.map((price, index) => (
        <Fragment key={price.service_id}>
          <OtherService
            price={price}
            services={services}
            onOpenServiceDetail={onOpenServiceDetail}
            onRemove={onRemoveFromCart}
            invalidServiceIds={invalidServiceIds}
          />

          {index < otherPrices.length - 1 && <Divider />}
        </Fragment>
      ))}
    </ServiceWrapper>
  );

  const body = (
    <CartWrapper>
      {cart.items.length === 0 ? emptyCart : serviceList}
    </CartWrapper>
  );

  return (
    <Popup
      open
      scrollBody
      width="480px"
      height={!isMobile ? '640px' : null}
      onClose={onClose}
      type={isMobile ? PopupType.mobileFull : PopupType.center}
      closeWhenClickOutside
      headerConfig={{ title: 'Giỏ hàng' }}
      body={body}
      footerStyle={{ borderTop: 'none', padding: '0' }}
      footer={
        <CheckoutRegion
          hasCoupon={hasCoupon}
          cart={cart}
          onOpenCoupon={onOpenCoupon}
          onOpenPayment={() => {
            onOpenPayment();
            onClose();
          }}
          disabledPayment={disabledPayment}
        />
      }
    />
  );
};

export default memo(Cart);
