import DisplayService from './display-service';
import { PRICE_COMPARE_DATA } from './price-compare/price-compare-data';
import PriceCompare from './price-compare/price-compare';
import { useState } from 'react';
import AddonService from './addon-service';

const ServiceList = ({
  onShowDetail,
  serviceSettings,
  onAddToCart,
  cart,
  classified
}) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      {/* Dịch vụ hiển thị. */}
      <DisplayService
        onAddToCart={onAddToCart}
        serviceSettings={serviceSettings}
        cart={cart}
        onShowDetail={onShowDetail}
        setExpanded={setExpanded}
        classified={classified}
      />

      {/* Các loại dịch vụ khác (addon). */}
      <AddonService
        items={serviceSettings?.addons}
        cart={cart}
        onAddToCart={onAddToCart}
      />

      {/** Bảng so sánh gói Combo */}
      <PriceCompare
        data={PRICE_COMPARE_DATA}
        onAddToCart={onAddToCart}
        cartItems={cart.items}
        expanded={expanded}
        setExpanded={setExpanded}
      />
    </>
  );
};

export default ServiceList;
