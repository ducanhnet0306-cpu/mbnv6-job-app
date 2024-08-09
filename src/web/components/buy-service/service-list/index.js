import { useState } from 'react';
import DisplayService from './display-service';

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

const ServiceList = ({ classified }) => {
  const [isCheck, setIsCheck] = useState(false);
  const [isHaveCheck, setIsHaveCheck] = useState(false);
  const [valueDisplay, setValueDisplay] = useState(optionsDisplayTest[1]);

  const onChangeOption = item => {};

  const onAddToCart = type => {};

  const onChangeCheck = () => {
    setIsCheck(!isCheck);
  };

  return (
    <>
      {/* Dịch vụ hiển thị. */}
      <DisplayService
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

      {/* Các loại dịch vụ khác (addon, candidate, ...). */}
    </>
  );
};

export default ServiceList;
