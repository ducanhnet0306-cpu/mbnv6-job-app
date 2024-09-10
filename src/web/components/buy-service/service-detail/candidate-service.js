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
        <div className="price">{`${numberWithDots(pricePerUnit)} đ/lượt`}</div>
      </div>
      <div className="discount">
        {item.discount > 0 && `- ${item.discount}%`}
      </div>
    </PriceItemWrapper>
  );
};

export const CandidateService = ({
  cart,
  onAddToCart,
  onClose,
  service,
  isSubModal,
  hasUpdate
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [minQuantity, setMinQuantity] = useState(1);
  const [maxQuantity, setMaxQuantity] = useState(9999);
  const [result, setResult] = useState({
    amount: 0,
    discount_amount: 0,
    amount_per_unit: 0,
    quantity: 0
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const minQuantity = service.prices[0]?.quantity_from || 1;
    const maxQuantity =
      service.prices[service.prices.length - 1]?.quantity_to || 9999;

    const defaultQuantity =
      cart.items?.find(
        item => item.service_id === Constant.serviceIds.buyCandidate
      )?.quantity ||
      service?.price?.quantity ||
      minQuantity;

    setMinQuantity(minQuantity);
    setMaxQuantity(maxQuantity);
    calculatePrice(defaultQuantity);
  }, []);

  const onQuantityChange = quantity => {
    if (quantity >= minQuantity) {
      setError('');
    }

    calculatePrice(quantity);
  };

  const getPrice = quantity =>
    service.prices.find(
      s => s.quantity_from <= quantity && quantity <= s.quantity_to
    );

  const calculatePrice = quantity => {
    const price = getPrice(quantity);
    if (price) {
      const amount = quantity * price.amount_per_unit;
      const discountAmount = (price.discount * amount) / 100;
      const amountPerUnit =
        price.amount_per_unit - (price.amount_per_unit * price.discount) / 100;
      setResult({
        amount,
        discount_amount: discountAmount,
        amount_per_unit: amountPerUnit,
        quantity
      });
    } else {
      setResult({
        amount: 0,
        discount_amount: 0,
        amount_per_unit: 0,
        quantity
      });
    }
  };

  const validQuantity = () => {
    if (result.quantity < minQuantity) {
      setError(`Lượt mua phải lớn hơn hoặc bằng ${minQuantity}`);
      return false;
    }

    setError('');
    return true;
  };

  const onPreCheckAddToCart = () => {
    if (validQuantity()) {
      // Price là giá trên từng item, result là giá cuối cùng.
      const price = getPrice(result.quantity);
      onAddToCart({
        ...price,
        ...result,
        service_id: service.service_id,
        service_type: service.service_type
      });
      onClose();
    }
  };

  const getServiceActive = service => service.quantity === result.quantity;

  const onInputChange = e => onQuantityChange(+numberOnly(e.target.value));

  const footer = (
    <Button
      type="submit"
      variant={ButtonVariant.solidDarker}
      onClick={onPreCheckAddToCart}
    >
      {hasUpdate ? 'Cập nhật giỏ hàng' : 'Thêm vào giỏ hàng'}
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
          {service.show_prices.map(price => (
            <PriceItem
              key={price.id}
              item={price}
              active={getServiceActive(price)}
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
              disabled={result.quantity <= minQuantity}
              onClick={() => onQuantityChange(result.quantity - 1)}
            />

            <input
              type="text"
              value={result.quantity}
              onChange={onInputChange}
              maxLength={4}
            />

            <IncreaseButton
              type="button"
              disabled={result.quantity >= maxQuantity}
              onClick={() => onQuantityChange(result.quantity + 1)}
            />
          </div>

          {error && <InputError>{error}</InputError>}
        </div>

        <div className="result">
          <span className="total">
            Giá: {numberWithDots(result.amount - result.discount_amount)} VNĐ
          </span>
          <span className="price">{`( Đơn giá: ${numberWithDots(
            result.amount_per_unit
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
