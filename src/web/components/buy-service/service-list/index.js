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
  cart
}) => {
  const displayService = serviceSettings.displays[0];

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
      />

      {/* Các loại dịch vụ khác (addon, candidate, ...). */}
      <ServiceWrapper>
        <ServiceItem
          title="Gia tăng hiệu quả"
          items={serviceSettings.addons}
          onShowDetail={onShowDetail}
        />

        <ServiceItem
          title="Hồ sơ ứng viên"
          items={serviceSettings.candidates}
          onShowDetail={onShowDetail}
        />
      </ServiceWrapper>
    </>
  );
};

export default memo(ServiceList);
