import React, { useEffect, useState } from 'react';
import { PurchaseServiceContainer, PurchaseTitle } from './style';
import Meta from '../common/seo/meta';
import { useRouter } from 'next/router';
import { Constant, Resources } from '@/resources';
import { useAppContext } from '@/context';
import { AccountNavigator } from '../account/style';
import queryString from 'query-string';
import ServiceList from './service-list';
import CheckoutCard from './checkout-card';
import ServiceDetail, {
  AddonService,
  CandidateService
} from './service-detail';
import PaymentSuccess from './payment-success';
import Payment from './payment';
import { classifiedServices } from '@/services';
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
  const [cart, setCart] = useState([]);
  const [showDetailService, setShowDetailService] = useState(false);
  const [detailService, setDetailService] = useState(null);
  const [openDetailPayment, setOpenDetailPayment] = useState(false);
  const [openPopupCoupon, setOpenPopupCoupon] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState({});
  const [showCart, setShowCart] = useState(false);
  const [serviceSetting, setServiceSetting] = useState({});

  //---------------Effects-----------------
  useEffect(() => {
    if (location.hash) {
      const hash = queryString.parse(location.hash, {
        parseNumbers: true
      });

      if (hash.id > 0) {
        getClassified(hash.id);
        getServiceSetting();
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
      setServiceSetting({ ...resp.data });
    }
  };

  const onBack = () => {
    router.push(Resources.pages.manageListing);
  };

  const onAddToCart = service => {
    console.log('onAddToCart service', service);
    const newCart = [...cart];
    const existedIndex = cart.findIndex(
      item => item.service_id === service.service_id
    );
    if (existedIndex >= 0) {
      newCart[existedIndex] = service;
    } else {
      newCart.push(service);
    }
    setCart(newCart);
  };

  const onOpenPayment = () => {
    setOpenDetailPayment(true);
  };
  console.log('cart :>> ', cart);

  const onPayment = () => {};

  const onClickCart = () => {
    setShowCart(true);
  };

  const onChangeCoupon = item => {
    setSelectedCoupon(item);
  };

  // if (true) {
  //   return <PaymentSuccess invoice_id={600000} />;
  // }
  const onShowDetail = service => {
    console.log('service :>> ', service);
    setShowDetailService(true);
    setDetailService(service);
  };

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
          serviceSetting={serviceSetting}
          onAddToCart={onAddToCart}
        />
      </PurchaseServiceContainer>

      {showDetailService && (
        <ServiceDetail
          onClose={() => setShowDetailService(false)}
          service={detailService}
          classified={classified}
          onAddToCart={onAddToCart}
          cart={cart}
          serviceSetting={serviceSetting}
        />
      )}
      {/* 
      {showDetailService &&
        (detailService.id === Constant.serviceIds.topads ||
          detailService.id === Constant.serviceIds.urgent) && (
          <AddonService
            onClose={() => setShowDetailService(false)}
            service={detailService}
            classified={classified}
            onAddToCart={onAddToCart}
            cart={cart}
            serviceSetting={serviceSetting}
          />
        )}

      {showDetailService &&
        detailService?.id === Constant.serviceIds.candidate && (
          <CandidateService
            onClose={() => setShowDetailService(false)}
            onAddToCart={onAddToCart}
          />
        )} */}

      {showCart && <Cart cart={cart} onClose={() => setShowCart(false)} />}

      <CheckoutCard
        onOpenPayment={onOpenPayment}
        onClickCart={onClickCart}
        cart={cart}
      />

      {openDetailPayment && (
        <Payment
          // cartItems={cart}
          onPayment={onPayment}
          onClose={() => setOpenDetailPayment(false)}
          onOpenPopupCoupon={() => setOpenPopupCoupon(true)}
          selectedCoupon={selectedCoupon}
        />
      )}

      {openPopupCoupon && (
        <PopupCoupon
          onChange={onChangeCoupon}
          onClose={() => setOpenPopupCoupon(false)}
          selectedCoupon={selectedCoupon}
        />
      )}
    </>
  );
};

export default BuyService;
