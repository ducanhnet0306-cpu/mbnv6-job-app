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
import ExitPage from './exit-page';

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

  //---------------Effects-----------------
  useEffect(() => {
    if (location.hash) {
      const classifiedFromHash = queryString.parse(location.hash, {
        parseNumbers: true
      });

      setClassified(classifiedFromHash);
    }
  }, [location.hash]);

  //---------------Functions-----------------
  const onBack = () => {
    router.push(Resources.pages.manageListing);
  };

  const onAddToCart = service => {
    console.log('onAddToCart service', service);
  };

  const onPayment = () => {};

  const onClickCart = () => {};

  const onShowDetail = type => {
    setShowDetailService(true);
    setDetailService({ ...detailService, type: type });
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

      <PurchaseServiceContainer>
        {!isMobile && (
          <PurchaseTitle>
            <h1>Mua dịch vụ</h1>
            <p>Tuyển dụng hiệu quả với giá ưu đãi cùng Vieclam.net</p>
          </PurchaseTitle>
        )}

        <ServiceList classified={classified} onShowDetail={onShowDetail} />
      </PurchaseServiceContainer>

      {self?.id === 1015 && (
        <button onClick={() => setShowDetailService(true)}>click me</button>
      )}

      {showDetailService && detailService?.type === 'adons' && (
        <AddonService
          onClose={() => setShowDetailService(false)}
          // service={detailService}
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
        onPayment={onPayment}
        onClickCart={onClickCart}
        cart={cart}
      />
    </>
  );
};

export default BuyService;
