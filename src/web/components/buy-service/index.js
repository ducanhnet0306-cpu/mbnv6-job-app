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

const BuyService = () => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [classified, setClassified] = useState({});

  const [cart, setCart] = useState([]);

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
    // mobile về home employer.
    router.push(Resources.pages.employer);
  };

  const onPayment = () => {};

  const onClickCart = () => {};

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

        <ServiceList classified={classified} />
      </PurchaseServiceContainer>

      <CheckoutCard
        onPayment={onPayment}
        onClickCart={onClickCart}
        cart={cart}
      />
    </>
  );
};

export default BuyService;
