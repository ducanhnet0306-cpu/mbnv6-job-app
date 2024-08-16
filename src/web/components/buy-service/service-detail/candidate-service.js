import { Button, ButtonVariant, InputError } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import {
  Banner,
  DecreaseButton,
  IncreaseButton,
  InputWrapper,
  MoreOption,
  PriceItemWrapper,
  ServiceDescription,
  ServiceWrapper
} from './style';
import { numberOnly, numberWithDots } from '@/utils/common';
import { LineHR } from '@/components/common';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { Constant } from '@/resources';

const PriceListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  > .label {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #000;
  }

  > .price-list {
    display: flex;
    gap: 8px;

    ${device.down.md`
      flex-flow: row wrap;
    `}
  }
`;

export const CandidateService = ({
  cart,
  onAddToCart,
  onClose,
  service,
  isSubModal
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [selectedItem, setSelectedItem] = useState();
  const [minQuantity, setMinQuantity] = useState(1);
  const [services, setServices] = useState([]);
  const [result, setResult] = useState({ totalPrice: 0, price: 0 });
  const [quantity, setQuantity] = useState(
    cart.items?.find(
      item => item.service_id === Constant.serviceIds.buyCandidate
    )?.quantity || service?.price?.quantity
  );
  const [error, setError] = useState('');

  //------------------------Effects------------------------
  useEffect(() => {
    if (service && Object.keys(service).length > 0) {
      const prices = service.prices || [];
      getJobServices(prices);
    }
  }, [service]);

  useEffect(() => {
    if (services.length > 0) {
      calculatePrice(quantity);
    }
  }, [services, quantity]);

  //------------------------Functions----------------------
  const getJobServices = prices => {
    // TODO: Filter service có khuyến mãi ở client. Logic đổi phía service
    // cần điều chỉnh chỗ này.
    const minService = prices[0];
    if (minService) {
      setMinQuantity(minService.quantity_from);
    }
    setServices(prices);
  };

  const onQuantityChange = (quantity, item) => {
    if (quantity >= minQuantity) {
      setError('');
    }

    setQuantity(quantity);
    setSelectedItem({ ...item });
  };

  const calculatePrice = quantity => {
    const service = services.find(
      service =>
        service.quantity_from <= quantity && quantity <= service.quantity_to
    );

    if (service) {
      const final_amount =
        service.amount - (service.amount * service.discount) / 100;
      const totalPrice = quantity * final_amount;
      setResult({ totalPrice, price: final_amount });
    } else {
      setResult({ totalPrice: 0, price: 0 });
    }
  };

  const validQuantity = () => {
    if (quantity < minQuantity) {
      setError(`Lượt mua phải lớn hơn hoặc bằng ${minQuantity}`);
      return false;
    }

    setError('');
    return true;
  };

  const onClickValid = item => {
    if (validQuantity()) {
      onAddToCart({
        ...item,
        quantity,
        service_id: service.service_id
      });
      onClose();
    }
  };

  const getServiceActive = service => service.quantity === +quantity;

  const onInputChange = e => onQuantityChange(+numberOnly(e.target.value));

  const PriceItem = ({ item, active, onSelect }) => {
    const pricePerUnit = item.amount / item.quantity;
    const priceDiscountPerUnit =
      pricePerUnit - (pricePerUnit * item.discount) / 100;
    return (
      <PriceItemWrapper
        active={active}
        onClick={() => onSelect(item.quantity, item)}
      >
        <div className="detail">
          <div className="quantity">{`${item.quantity} Lượt`}</div>
          <div className="discount-price">{`${numberWithDots(
            priceDiscountPerUnit
          )} đ/Lượt`}</div>
          <div className="price">{`${numberWithDots(
            pricePerUnit
          )} đ/lượt`}</div>
        </div>
        <div className="discount">
          {item.discount > 0 && `- ${item.discount}%`}
        </div>
      </PriceItemWrapper>
    );
  };

  const footer = (
    <Button
      type="submit"
      variant={ButtonVariant.solidDarker}
      onClick={() => onClickValid(selectedItem)}
    >
      Thêm vào giỏ hàng
    </Button>
  );

  const body = (
    <ServiceWrapper>
      <Banner>
        <img src={service.image} alt="candidate" />
      </Banner>

      <ServiceDescription>
        <p>Mở khóa hồ sơ cần có lượt xem</p>
        <p>
          Hồ sơ đã mua sẽ hiển thị trong <b>Quản lý ứng viên</b> 30 ngày
        </p>
      </ServiceDescription>

      <LineHR />

      <PriceListWrapper>
        <div className="price-list">
          {service.show_prices.map(service => (
            <PriceItem
              key={service.service_id}
              item={service}
              active={getServiceActive(service)}
              onSelect={onQuantityChange}
            />
          ))}
        </div>
      </PriceListWrapper>

      <MoreOption>
        <span>Hoặc chọn số lượt mua khác:</span>
      </MoreOption>

      <InputWrapper>
        <div>
          <div className="input">
            <DecreaseButton
              type="button"
              disabled={quantity <= minQuantity}
              onClick={() => onQuantityChange(quantity - 1)}
            />

            <input
              type="text"
              value={quantity}
              onChange={onInputChange}
              maxLength={4}
            />

            <IncreaseButton
              type="button"
              onClick={() => onQuantityChange(quantity + 1)}
            />
          </div>

          {error && <InputError>{error}</InputError>}
        </div>

        <div className="result">
          <span className="total">
            Giá: {numberWithDots(result.totalPrice)} VNĐ
          </span>
          <span className="price">{`( Đơn giá: ${numberWithDots(
            result.price
          )}VNĐ/ lượt )`}</span>
        </div>
      </InputWrapper>
    </ServiceWrapper>
  );

  return (
    <Popup
      open
      scrollBody
      width="480px"
      height={!isMobile && '640px'}
      onClose={onClose}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="50px"
      closeWhenClickOutside
      isSubModal={isSubModal}
      headerConfig={{ title: 'Chọn chi tiết' }}
      footer={footer}
      body={body}
    />
  );
};

CandidateService.defaultProps = {
  onAddToCart: () => void 0,
  onClose: () => void 0
};
