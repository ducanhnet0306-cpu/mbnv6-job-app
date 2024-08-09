import React, { useEffect, useState } from 'react';
import { PurchaseServiceContainer, PurchaseTitle } from './style';
import Meta from '../common/seo/meta';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { useAppContext } from '@/context';
import { AccountNavigator } from '../account/style';
import PaymentService from './payment';
import PurchaseDisplay from './purchase-display';
import queryString from 'query-string';

const optionsDisplayTest = [
  {
    id: 1,
    name: 'Tin miễn phí (30 ngày)',
    discount: 0,
    max_limit: 1,
    used: 0,
    is_free: true
  },
  { id: 2, name: '10 ngày', discount: 30 },
  { id: 3, name: '15 ngày', discount: 30 },
  { id: 4, name: '30 ngày', discount: 30 },
  { id: 5, name: '60 ngày', discount: 30 },
  { id: 6, name: '90 ngày', discount: 30 }
];

const PurchaseServiceComponent = () => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [classified, setClassified] = useState({});
  const [isCheck, setIsCheck] = useState(false);
  const [isHaveCheck, setIsHaveCheck] = useState(false);
  const [cart, setCart] = useState([]);
  const [valueDisplay, setValueDisplay] = useState(optionsDisplayTest[1]);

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

  const onChangeOption = item => {};

  const onAddToCart = type => {};

  const onChangeCheck = () => {
    setIsCheck(!isCheck);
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

        {/** Chọn mua dịch vụ hiển thị */}
        <PurchaseDisplay
          onChangeOption={onChangeOption}
          onAddToCart={onAddToCart}
          onChangeCheck={onChangeCheck}
          classified={classified}
          isCheck={isCheck}
          isHaveCheck={isHaveCheck}
          valueDisplay={valueDisplay}
          setValueDisplay={setValueDisplay}
          optionsDisplay={optionsDisplayTest}
        />
      </PurchaseServiceContainer>

      {/** Thanh toán dịch vụ */}
      <PaymentService
        onPayment={onPayment}
        onClickCart={onClickCart}
        cart={cart}
      />
    </>
  );
};

export default PurchaseServiceComponent;
