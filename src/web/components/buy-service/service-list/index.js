import { memo, useState } from 'react';
import DisplayService from './display-service';
import ServiceItem from './common-service';
import { ServiceWrapper } from './style';

const ServiceList = ({
  classified,
  onShowDetail,
  serviceSettings,
  onAddToCart,
  onRemoveFromCart,
  cart,
  isCheckDisplay,
  setIsCheckDisplay
}) => {
  const displayService = serviceSettings.displays[0];

  const redirect = (
    <a href="/candidates" target="_blank">
      Xem thêm
    </a>
  );

  return (
    <>
      {/* Dịch vụ hiển thị. */}
      <DisplayService
        onAddToCart={onAddToCart}
        onRemoveFromCart={onRemoveFromCart}
        classified={classified}
        config={displayService}
        serviceSettings={serviceSettings}
        cart={cart}
        isCheckDisplay={isCheckDisplay}
        setIsCheckDisplay={setIsCheckDisplay}
      />

      {/* Các loại dịch vụ khác (addon, candidate, ...). */}
      <ServiceWrapper>
        <ServiceItem
          title="Gia tăng hiệu quả"
          items={serviceSettings.addons}
          onShowDetail={onShowDetail}
        />

        <ServiceItem
          title="Tìm thêm hồ sơ khác"
          subTitle="Hơn 100.000+ hồ sơ Vieclam.net đang sẵn sàng để bạn liên hệ."
          items={serviceSettings.candidates}
          onShowDetail={onShowDetail}
          showRedirect={redirect}
        />
      </ServiceWrapper>
    </>
  );
};

export default memo(ServiceList);
