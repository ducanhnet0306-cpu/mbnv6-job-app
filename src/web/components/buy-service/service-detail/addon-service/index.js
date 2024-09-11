import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import {
  Banner,
  PriceItem,
  PriceListWrapper,
  ServiceDescription,
  ServiceWrapper
} from '../style';
import { useEffect, useState } from 'react';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { BuyDisplayPopup } from './buy-display-popup';

/** Số ngày tối đa có thể mua dịch vụ addon. */
const getRemainingDays = (cart, classified, service_id) => {
  let days = 0;
  // Ngày hiển thị tin mua thêm.
  const displayService = cart.items.find(
    item => item.service_id === Constant.serviceIds.display
  );
  if (displayService) {
    days += displayService.quantity;
  }

  // Ngày addon đã mua.
  const addonBoughtDays =
    classified.datas.find(item => item.service_id === service_id)?.quantity ||
    0;
  // Ngày hiển thị còn lại.
  const remainingDisplayDays =
    classified.datas.find(
      item => item.service_id === Constant.serviceIds.display
    )?.quantity || 0;

  days += remainingDisplayDays - addonBoughtDays;

  return days;
};

/** AddonService: hiển thị chung cho dịch vụ addon (TopAds, Tuyển gấp), phân biệt theo service.service_id. */
const AddonService = ({
  cart,
  classified,
  service,
  onAddToCart,
  onClose,
  serviceSettings,
  isSubModal,
  hasUpdate
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [selectedPrice, setSelectedPrice] = useState(null);
  const [openBuyDisplay, setOpenBuyDisplay] = useState(false);

  const remainingDisplayDays = getRemainingDays(
    cart,
    classified,
    service.service_id
  );

  useEffect(() => {
    if (service.price) {
      // Price được chọn từ cart hoặc từ config.
      const selectedItem =
        cart.items.find(item => item.service_id === service.service_id) ||
        service.price;
      setSelectedPrice(selectedItem);
    }
  }, [service]);

  const onSelectPrice = price => setSelectedPrice(price);

  const onPreSave = () => {
    if (selectedPrice.quantity > remainingDisplayDays) {
      setOpenBuyDisplay(true);
    } else {
      onAddToCart({
        ...selectedPrice,
        service_id: service.service_id,
        service_type: service.service_type
      });
      onClose();
    }
  };

  const footer = (
    <Button
      type="submit"
      variant={ButtonVariant.solidDarker}
      onClick={onPreSave}
      disabled={!selectedPrice}
    >
      {hasUpdate ? 'Cập nhật giỏ hàng' : 'Thêm vào giỏ hàng'}
    </Button>
  );

  const body = (
    <ServiceWrapper>
      <Banner>
        <img src={service.image} alt={service.name} />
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
    <>
      <Popup
        open
        scrollBody
        width="480px"
        onClose={onClose}
        type={isMobile ? PopupType.pinBottom : PopupType.center}
        pinMarginTop="94px"
        closeWhenClickOutside
        isSubModal={isSubModal}
        headerConfig={{ title: 'Chọn chi tiết' }}
        footer={footer}
        body={body}
      />

      {openBuyDisplay && (
        <BuyDisplayPopup
          onClose={() => setOpenBuyDisplay(false)}
          displayOptions={serviceSettings.displays?.[0].prices}
          onAddToCart={onAddToCart}
        />
      )}
    </>
  );
};

AddonService.defaultProps = {
  service: {},
  onAddToCart: () => void 0,
  onClose: () => void 0,
  cart: { items: [] }
};

export { AddonService };
