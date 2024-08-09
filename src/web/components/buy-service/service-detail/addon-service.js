import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import {
  Banner,
  PriceItem,
  PriceListWrapper,
  ServiceDescription,
  ServiceWrapper
} from './style';
import { useState } from 'react';
import { useAppContext } from '@/context';

const AddonService = ({ service, onAddToCart, onClose }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [selectedPrice, setSelectedPrice] = useState(service?.prices[0]);

  const onSelectPrice = price => setSelectedPrice(price);

  const footer = (
    <Button
      type="submit"
      variant={ButtonVariant.solidDarker}
      onClick={() => onAddToCart(selectedPrice)}
      disabled={!selectedPrice}
    >
      Thêm vào giỏ hàng
    </Button>
  );

  const body = (
    <ServiceWrapper>
      <Banner>
        <img
          src={isMobile ? service.mobile_image : service.image}
          alt={service.name}
        />
      </Banner>

      <ServiceDescription>
        <span className="name">{service.name}</span>
        <span className="description">{service.description}</span>
      </ServiceDescription>

      <PriceListWrapper>
        <div className="label">Chọn số ngày hiển thị</div>
        <div className="price-list">
          {service.prices.map((price, index) => (
            <PriceItem
              key={index}
              className={
                selectedPrice?.quantity === price.quantity ? 'active' : ''
              }
              onClick={() => onSelectPrice(price)}
            >
              <div className="info">
                <span className="quantity">{price.quantity} ngày</span>
                {price.discount > 0 && (
                  <span className="discount">-{price.discount}%</span>
                )}
              </div>
              <div className="price">{price.description}</div>
            </PriceItem>
          ))}
        </div>
      </PriceListWrapper>
    </ServiceWrapper>
  );

  return (
    <Popup
      open
      scrollBody
      width="480px"
      onClose={onClose}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="94px"
      closeWhenClickOutside={false}
      headerConfig={{ title: 'Chọn chi tiết' }}
      footer={footer}
      body={body}
    />
  );
};

AddonService.defaultProps = {
  service: {
    id: 7003,
    name: 'Tin TopAds',
    description:
      'Tin đăng có hình ảnh, vị trí hiển thị độc quyền kèm theo nhãn TopAds',
    image: '/images/buy-service/service-detail-topads.png',
    mobile_image: '/images/buy-service/service-detail-topads-mobile.png',
    prices: [
      { quantity: 3, description: '270.000đ', discount: 0 },
      { quantity: 7, description: '300.000đ', discount: 60 },
      { quantity: 15, description: '400.000đ', discount: 70 },
      { quantity: 30, description: '500.000đ', discount: 70 },
      { quantity: 90, description: '600.000đ', discount: 80 }
    ]
  },
  onAddToCart: () => void 0,
  onClose: () => void 0
};

export { AddonService };
