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
import { AddonService, CandidateService } from './service-detail';
import PaymentSuccess from './payment-success';
import Payment from './payment';
import { classifiedServices } from '@/services';
import { toast } from 'react-toastify';
import PopupCoupon from './common/popup-coupon';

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
  const [coupon, setCoupon] = useState(null);

  //---------------Effects-----------------
  useEffect(() => {
    if (location.hash) {
      const hash = queryString.parse(location.hash, {
        parseNumbers: true
      });

      getClassified(hash.id);
    }
  }, [location.hash]);

  //---------------Functions-----------------
  const getClassified = async id => {
    if (id > 0) {
      const resp = await classifiedServices.getDetail({ id });
      if (resp.success) {
        //setClassified(resp.data || {});
        setClassified({
          id: 123,
          title: 'Test title',
          remaining_topads_days: 5,
          remaining_urgent_days: 7
        });
      } else {
        toast.error(resp.error?.message);
      }
    }
  };

  const onBack = () => {
    router.push(Resources.pages.manageListing);
  };

  const onAddToCart = service => {
    console.log('onAddToCart service', service);
  };

  const onOpenPayment = () => {
    setOpenDetailPayment(true);
  };

  const onPayment = () => {};

  const onClickCart = () => {};

  const onShowDetail = type => {
    setShowDetailService(true);
    setDetailService({ ...detailService, type: type });
  };

  const onChangeCoupon = item => {
    setCoupon(item);
  };

  // if (true) {
  //   return <PaymentSuccess invoice_id={600000} />;
  // }

  return (
    <>
      <Meta title="Mua dịch vụ" />

      <AccountNavigator
        title="Mua dịch vụ"
        btnLeft={true}
        btnRight={() => {}}
        onPrev={onBack}
      />

      {self?.id === 1015 && (
        <button
          onClick={() => {
            setShowDetailService(true);
            setDetailService({ type: 'adons' });
          }}
        >
          click me
        </button>
      )}

      <PurchaseServiceContainer>
        {!isMobile && (
          <PurchaseTitle>
            <h1>Mua dịch vụ</h1>
            <p>Tuyển dụng hiệu quả với giá ưu đãi cùng Vieclam.net</p>
          </PurchaseTitle>
        )}

        <ServiceList classified={classified} onShowDetail={onShowDetail} />
      </PurchaseServiceContainer>

      {showDetailService && detailService?.type === 'addons' && (
        <AddonService
          onClose={() => setShowDetailService(false)}
          // service={detailService}
          classified={classified}
          onAddToCart={onAddToCart}
        />
      )}

      {showDetailService && detailService?.type === 'candidate' && (
        <CandidateService
          onClose={() => setShowDetailService(false)}
          onAddToCart={onAddToCart}
        />
      )}

      <CheckoutCard
        onOpenPayment={onOpenPayment}
        onClickCart={onClickCart}
        cart={cart}
        coupon={coupon}
      />

      {openDetailPayment && (
        <Payment
          // cartItems={cart}
          onPayment={onPayment}
          onClose={() => setOpenDetailPayment(false)}
          onOpenPopupCoupon={() => setOpenPopupCoupon(true)}
        />
      )}

      {openPopupCoupon && (
        <PopupCoupon
          onChange={onChangeCoupon}
          onClose={() => setOpenPopupCoupon(false)}
        />
      )}
    </>
  );
};

export default BuyService;
