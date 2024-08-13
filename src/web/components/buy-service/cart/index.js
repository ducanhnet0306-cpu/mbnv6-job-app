import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import {
  CartWrapper,
  DisplayServiceItem,
  EmptyCart,
  ServiceWrapper
} from './style';
import { Constant } from '@/resources';

const Cart = ({ cart, onClose, services }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const displayService = cart.find(
    item => item.service_id === Constant.serviceIds.display
  );
  const otherServices = cart.filter(
    item => item.serviceI_id !== Constant.serviceIds.display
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
      {displayService && <DisplayServiceItem service={displayService} />}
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
