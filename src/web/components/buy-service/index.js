import React, { useEffect, useState } from 'react';
import { PurchaseServiceContainer, PurchaseTitle } from './style';
import Meta from '../common/seo/meta';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { useAppContext } from '@/context';
import { AccountNavigator } from '../account/style';
import queryString from 'query-string';
import ServiceList from './service-list';
import CheckoutCard from './checkout-card';
import ServiceDetail from './service-detail';
import PaymentSuccess from './payment-success';
import Payment from './payment';
import { classifiedServices, couponServices } from '@/services';
import { toast } from 'react-toastify';
import PopupCoupon from './common/popup-coupon';
import Cart from './cart';

const BuyService = () => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  const [classified, setClassified] = useState({});
  const [cart, setCart] = useState({
    total: 0,
    discount: 0,
    coupon: null,
    items: []
  });
  const [openDetailService, setOpenDetailService] = useState(false);
  const [detailService, setDetailService] = useState(null);
  const [openPayment, setOpenPayment] = useState(false);
  const [openCoupon, setOpenCoupon] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const [serviceSettings, setServiceSettings] = useState(null);
  // Tất cả loại dịch vụ.
  const [services, setServices] = useState([]);
  const [coupons, setCoupons] = useState([]);

  const [loadingConfig, setLoadingConfig] = useState(true);

  //---------------Effects-----------------
  useEffect(() => {
    if (location.hash) {
      const hash = queryString.parse(location.hash, {
        parseNumbers: true
      });

      if (hash.id > 0) {
        getClassified(hash.id);
        getServiceSetting();
        getCoupons();
      }
    }
  }, [location.hash]);

  //---------------Functions-----------------
  const getClassified = async id => {
    const resp = await classifiedServices.getBuyService({ id });
    if (resp.success) {
      setClassified(resp.data || {});
    } else {
      toast.error(resp.error?.message);
    }
  };

  const getServiceSetting = async () => {
    const resp = await classifiedServices.getServiceSetting();
    if (resp.success && resp.data) {
      setServiceSettings({ ...resp.data });
      const { displays, addons, candidates } = resp.data;
      setServices([...displays, ...addons, ...candidates]);
    }
    setLoadingConfig(false);
  };

  const getCoupons = async () => {
    const resp = await couponServices.getMyCoupons({});
    if (resp.success) {
      setCoupons(resp.data || []);
    }
  };

  const onBack = () => {
    router.push(Resources.pages.manageListing);
  };

  const onAddToCart = service => {
    console.log('onAddToCart service', service);
    const items = [...cart.items];
    const existedIndex = items.findIndex(
      item => item.service_id === service.service_id
    );
    if (existedIndex >= 0) {
      items[existedIndex] = service;
    } else {
      items.push(service);
    }
    // Xóa mã thưởng khi update service.
    const coupon = null;
    const price = calculatePrice(items, coupon);
    const newCart = { ...cart, coupon, items, ...price };
    setCart(newCart);
  };

  const calculatePrice = (items, coupon) => {
    let total = 0;
    let discount = 0;

    items.forEach(item => {
      if (!item.is_free) {
        total += item.amount - item.discount_amount;
        discount = total - item.quantity * item.amount;
      }
    });

    // coupon.
    // TODO: rule tính toán coupon.
    if (coupon) {
      total -= coupon.amount;
      discount += coupon.amount;
    }

    return { total, discount };
  };

  // Xóa item khỏi cart
  const onRemoveFromCart = service => {
    const items = cart.items.filter(
      item => item.service_id !== service.service_id
    );

    // Xóa mã thưởng khi update service.
    const coupon = null;
    const price = calculatePrice(items, coupon);
    const newCart = { ...cart, coupon, items, ...price };
    setCart(newCart);
  };

  const onOpenPayment = () => {
    setOpenPayment(true);
  };

  const onPayment = () => {};

  const onClickCart = () => {
    setOpenCart(true);
  };

  const onChangeCoupon = coupon => {
    console.log('onChangeCoupon coupon :>> ', coupon);
    const price = calculatePrice(cart.items, coupon);
    setCart({ ...cart, ...price, coupon });
  };

  const onShowDetail = service_id => {
    console.log('onShowDetail service_id :>> ', service_id);
    setOpenDetailService(true);
    const service = services.find(s => s.service_id === service_id);
    console.log('onShowDetail service :>> ', service);
    setDetailService(service);
  };

  console.log('cart :>> ', cart);

  const hasCoupon = coupons?.some(c => !c.is_disabled);

  if (loadingConfig) {
    return null;
  }

  return (
    <>
      <Meta title="Mua dịch vụ" />
      <AccountNavigator
        title="Mua dịch vụ"
        btnLeft={true}
        btnRight={() => {}}
        onPrev={onBack}
      />

      <PurchaseServiceContainer>
        {!isMobile && (
          <PurchaseTitle>
            <h1>Mua dịch vụ</h1>
            <p>Tuyển dụng hiệu quả với giá ưu đãi cùng Vieclam.net</p>
          </PurchaseTitle>
        )}

        <ServiceList
          classified={classified}
          onShowDetail={onShowDetail}
          onAddToCart={onAddToCart}
          onRemoveFromCart={onRemoveFromCart}
          serviceSettings={serviceSettings}
          cart={cart}
        />
      </PurchaseServiceContainer>

      {openDetailService && (
        <ServiceDetail
          onClose={() => setOpenDetailService(false)}
          service={detailService}
          classified={classified}
          onAddToCart={onAddToCart}
          cart={cart}
          serviceSettings={serviceSettings}
          isSubModal={openCart}
          hasCoupon={hasCoupon}
        />
      )}

      {openCart && (
        <Cart
          cart={cart}
          onAddToCart={onAddToCart}
          onClose={() => setOpenCart(false)}
          serviceSettings={serviceSettings}
          services={services}
          onOpenCoupon={() => setOpenCoupon(true)}
          onOpenServiceDetail={onShowDetail}
          closeWhenClickOutside={
            !openCoupon && !openDetailService && !openPayment
          }
          onOpenPayment={onOpenPayment}
          coupons={coupons}
          onRemoveFromCart={onRemoveFromCart}
          hasCoupon={hasCoupon}
        />
      )}

      <CheckoutCard
        onOpenPayment={onOpenPayment}
        onClickCart={onClickCart}
        cart={cart}
      />

      {openPayment && (
        <Payment
          cart={cart}
          onPayment={onPayment}
          onClose={() => setOpenPayment(false)}
          onOpenPopupCoupon={() => setOpenCoupon(true)}
          closeWhenClickOutside={!openCoupon}
          hasCoupon={hasCoupon}
          services={services}
        />
      )}

      {openCoupon && (
        <PopupCoupon
          onChange={onChangeCoupon}
          onClose={() => setOpenCoupon(false)}
          selectedCoupon={cart.coupon}
          coupons={coupons}
        />
      )}
    </>
  );
};

export default BuyService;
