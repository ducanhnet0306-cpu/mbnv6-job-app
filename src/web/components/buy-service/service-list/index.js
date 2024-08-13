import { memo, useState } from 'react';
import DisplayService from './display-service';
import ServiceItem from './common-service';
import { ServiceWrapper } from './style';

const ServiceList = ({
  classified,
  onShowDetail,
  serviceSetting,
  onAddToCart
}) => {
  const displayService = serviceSetting.display;

  return (
    <>
      {/* Dịch vụ hiển thị. */}
      <DisplayService
        onAddToCart={onAddToCart}
        classified={classified}
        config={displayService}
        serviceSetting={serviceSetting}
      />

      {/* Các loại dịch vụ khác (addon, candidate, ...). */}
      <ServiceWrapper>
        <ServiceItem
          title="Gia tăng hiệu quả"
          items={serviceSetting.addons}
          onShowDetail={onShowDetail}
        />

        <ServiceItem
          title="Hồ sơ ứng viên"
          items={serviceSetting.candidates}
          onShowDetail={onShowDetail}
        />
      </ServiceWrapper>
    </>
  );
};

export default memo(ServiceList);
