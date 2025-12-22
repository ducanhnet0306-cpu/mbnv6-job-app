import DisplayService from './display-service';
import ServiceItem from './common-service';
import { CandidateLink, ServiceWrapper } from './style';
import { Resources } from '@/resources';

const ServiceList = ({
  classified,
  onShowDetail,
  serviceSettings,
  onAddToCart,
  onRemoveFromCart,
  cart,
  serviceRefDisplay
}) => {
  const displayService = serviceSettings?.displays?.[0];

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
        serviceRefDisplay={serviceRefDisplay}
      />

      {/* Các loại dịch vụ khác (addon). */}
      <ServiceWrapper>
        <ServiceItem
          title="Gia tăng hiệu quả"
          items={serviceSettings?.addons}
          onShowDetail={onShowDetail}
        />
      </ServiceWrapper>
    </>
  );
};

export default ServiceList;
