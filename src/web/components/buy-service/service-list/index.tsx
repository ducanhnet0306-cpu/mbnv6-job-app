import DisplayService, { ServiceItem } from './display-service';
import { PRICE_COMPARE_DATA } from './price-compare/price-compare-data';
import PriceCompare from './price-compare/price-compare';
import { useState } from 'react';
import AddonService from './addon-service';
import { SERVICE_ID } from '@/resources';

/* ---------------- Interfaces ---------------- */

interface CartItem {
  service_id: number;
  amount_value?: number;
}

interface Cart {
  items: CartItem[];
  [key: string]: unknown;
}

export interface AddonServiceItem {
  service_id: number;
  name?: string;
  [key: string]: any;
}

interface ServiceSettings {
  addons?: AddonServiceItem[];
  [key: string]: any;
}

interface Classified {
  id: number;
  [key: string]: unknown;
}

interface ServiceListProps {
  onShowDetail: (item: ServiceItem) => void;
  onAddToCart: (service: unknown) => void;
  serviceSettings?: ServiceSettings;
  cart: Cart;
  classified?: Classified;
}

const ServiceList = ({
  onShowDetail,
  serviceSettings,
  onAddToCart,
  cart,
  classified
}: ServiceListProps) => {
  const [expanded, setExpanded] = useState(false);
  const getDisabledFree = (service_id: number): boolean => {
    if (!serviceSettings?.standards) return false;
    const free = serviceSettings?.standards.find(
      (s: AddonServiceItem) => s.service_id === SERVICE_ID.FREE
    );

    return !free?.has_free && service_id === SERVICE_ID.FREE;
  };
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
        getDisabledFree={getDisabledFree}
        serviceSettings={serviceSettings}
      />
    </>
  );
};

export default ServiceList;
