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

const Cart = ({
  cart,
  onClose,
  serviceSettings,
  services,
  onOpenServiceDetail
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const displayPrice = cart.find(
    item => item.service_id === Constant.serviceIds.display
  );
  const otherPrices = cart.filter(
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
          serviceSetting={serviceSettings.display}
        />
      )}

      {displayPrice && otherPrices.length > 0 && <Divider />}

      {otherPrices.map(price => (
        <OtherService
          key={price.id}
          price={price}
          services={services}
          onUpdate={onOpenServiceDetail}
        />
      ))}
    </ServiceWrapper>
  );

  const body = (
    <CartWrapper>{cart.length === 0 ? emptyCart : serviceList}</CartWrapper>
  );

  return (
    <>
      <Popup
        open
        scrollBody
        width="480px"
        height="640px"
        onClose={onClose}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        closeWhenClickOutside
        headerConfig={{ title: 'Giỏ hàng' }}
        body={body}
      />
    </>
  );
};

export default Cart;
