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

const serviceSettingTest = {
  display: {
    id: Constant.serviceIds.display,
    name: 'Hiển thị tin',
    defaultValue: 2,
    required: true,
    prices: [
      {
        id: 1,
        name: 'Tin miễn phí (30 ngày)',
        discount: 0,
        quantity: 30,
        max_limit: 1,
        used: 1,
        is_free: true
      },
      { id: 2, quantity: 10, name: '10 ngày' },
      { id: 3, quantity: 15, name: '15 ngày', discount: 30 },
      { id: 4, quantity: 30, name: '30 ngày', discount: 30 },
      { id: 5, quantity: 60, name: '60 ngày', discount: 30 },
      { id: 6, quantity: 90, name: '90 ngày', discount: 30 }
    ]
  },
  addons: [
    {
      id: Constant.serviceIds.topads,
      name: 'Tin TopAds',
      description:
        'Tin đăng có hình ảnh, vị trí hiển thị độc quyền kèm theo nhãn TopAds',
      image: '/images/buy-service/service-detail-topads.png',
      mobile_image: '/images/buy-service/service-detail-topads-mobile.png',
      price: {
        quantity: 7,
        description: '300.000đ',
        discount: 60,
        amount: 12000,
        final_amount: 12000
      },
      prices: [
        { quantity: 3, description: '270.000đ', discount: 0 },
        { quantity: 7, description: '300.000đ', discount: 60 },
        { quantity: 15, description: '400.000đ', discount: 70 },
        { quantity: 30, description: '500.000đ', discount: 70 },
        { quantity: 90, description: '600.000đ', discount: 80 }
      ]
    },
    {
      id: Constant.serviceIds.urgent,
      name: 'Tin Tuyển gấp',
      description:
        'Tin đăng có hình ảnh, vị trí hiển thị độc quyền kèm theo nhãn TopAds',
      image: '/images/buy-service/service-detail-topads.png',
      mobile_image: '/images/buy-service/service-detail-topads-mobile.png',
      price: {
        quantity: 7,
        description: '300.000đ',
        discount: 60,
        amount: 12000,
        final_amount: 12000
      },
      prices: [
        { quantity: 3, description: '270.000đ', discount: 0 },
        { quantity: 7, description: '300.000đ', discount: 60 },
        { quantity: 15, description: '400.000đ', discount: 70 },
        { quantity: 30, description: '500.000đ', discount: 70 },
        { quantity: 90, description: '600.000đ', discount: 80 }
      ]
    }
  ],
  candidates: [
    {
      id: Constant.serviceIds.buyCandidate,
      name: 'Lượt xem hồ sơ',
      description: 'Mở khoá thông tin liên hệ hồ sơ ứng viên',
      image: '/images/mua-dich-vu/candidate.png',
      price: {
        id: 124,
        service_id: 7001,
        amount: 20000.0,
        discount: 0,
        discount_fixed: 0.0,
        quantity_from: 1,
        quantity_to: 4,
        unit_price: 20000.0,
        final_amount: 20000.0
      },
      prices: [
        {
          id: 124,
          service_id: 7001,
          amount: 20000.0,
          unit: 1.0,
          plus: 0.0,
          plus_fixed: 0.0,
          discount: 0,
          discount_fixed: 0.0,
          quantity_from: 1,
          quantity_to: 4,
          start_date: '2024-06-12T00:00:00+07:00',
          end_date: '2024-06-12T23:59:59+07:00',
          enabled: true,
          created_by: '4207',
          updated_by: '4207',
          created: '2024-06-12T16:18:40.366507+07:00',
          updated: '2024-06-12T16:18:40.366507+07:00',
          unit_price: 20000.0,
          final_amount: 20000.0
        },
        {
          id: 78,
          service_id: 7001,
          amount: 20000.0,
          unit: 1.0,
          plus: 0.0,
          plus_fixed: 0.0,
          discount: 5,
          discount_fixed: 0.0,
          quantity_from: 5,
          quantity_to: 9,
          start_date: '2023-10-03T00:00:00+07:00',
          end_date: '9999-10-04T23:59:59+07:00',
          enabled: true,
          created_by: '3082',
          updated_by: '4207',
          created: '2023-10-04T12:08:47.839331+07:00',
          updated: '2024-06-12T16:18:20.474968+07:00',
          unit_price: 20000.0,
          final_amount: 19000.0
        },
        {
          id: 79,
          service_id: 7001,
          amount: 20000.0,
          unit: 1.0,
          plus: 0.0,
          plus_fixed: 0.0,
          discount: 10,
          discount_fixed: 0.0,
          quantity_from: 10,
          quantity_to: 29,
          start_date: '2023-10-03T00:00:00+07:00',
          end_date: '9999-10-04T23:59:59+07:00',
          enabled: true,
          created_by: '3082',
          updated_by: '4207',
          created: '2023-10-04T14:04:09.354276+07:00',
          updated: '2024-05-28T16:26:30.844105+07:00',
          unit_price: 20000.0,
          final_amount: 18000.0
        },
        {
          id: 80,
          service_id: 7001,
          amount: 20000.0,
          unit: 1.0,
          plus: 0.0,
          plus_fixed: 0.0,
          discount: 15,
          discount_fixed: 0.0,
          quantity_from: 30,
          quantity_to: 9999,
          start_date: '2023-10-03T00:00:00+07:00',
          end_date: '9999-10-04T23:59:59+07:00',
          enabled: true,
          created_by: '3082',
          updated_by: '4207',
          created: '2023-10-04T14:04:30.899021+07:00',
          updated: '2024-05-28T16:28:10.896155+07:00',
          unit_price: 20000.0,
          final_amount: 17000.0
        }
      ]
    }
  ]
};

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
  const [serviceSetting, setServiceSetting] = useState({
    ...serviceSettingTest
  });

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
    const resp = await classifiedServices.getDetail({ id });
    if (resp.success) {
      //setClassified(resp.data || {});
      setClassified({
        id: 123,
        title: 'Test title',
        remaining_topads_days: 3,
        remaining_urgent_days: 7
      });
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
