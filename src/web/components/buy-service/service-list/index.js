import { useState } from 'react';
import DisplayService from './display-service';
import ServiceItem from './common-service';
import { ServiceWrapper } from './style';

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

const dataServiceTest = {
  addOn: [
    {
      id: 1,
      title: 'Tin TopAds',
      desc: 'Tin đăng có hình ảnh, vị trí hiển thị độc quyền kèm theo nhãn TopAds',
      price: 100000,
      discountPrice: 70000,
      img: '/images/mua-dich-vu/topads.png'
    },
    {
      id: 2,
      title: 'Tin Tuyển gấp',
      desc: 'Tin đăng có màu xanh nổi bật và nhãn Tuyển gấp',
      price: 100000,
      discountPrice: 70000,
      img: '/images/mua-dich-vu/tuyen-gap.png'
    }
  ],
  candidate: [
    {
      id: 3,
      title: 'Lượt mở khóa hồ sơ',
      desc: 'Mở khóa thông tin liên hệ hồ sơ ứng viên',
      price: 100000,
      discountPrice: 20000,
      img: '/images/mua-dich-vu/candidate.png'
    }
  ]
};

const ServiceList = ({ classified, onShowDetail }) => {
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
      <ServiceWrapper>
        <ServiceItem
          title="Gia tăng hiệu quả"
          items={dataServiceTest.addOn}
          type="add-on"
          onShowDetail={() => onShowDetail('addons')}
        />

        <ServiceItem
          title="Hồ sơ ứng viên"
          items={dataServiceTest.candidate}
          type="candidate"
          onShowDetail={() => onShowDetail('candidate')}
        />
      </ServiceWrapper>
    </>
  );
};

export default ServiceList;
