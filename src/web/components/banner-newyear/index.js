import React from 'react';
import { BannerNewYearContainer, BgBannerNewYear } from './style';

const BannerNewYear = ({ isShow, setIsShow }) => {
  const onClose = () => {
    setIsShow(false);
  };

  const onAction = () => {
    console.log('action banner new year');
  };
  return (
    <BannerNewYearContainer isShow={isShow}>
      <BgBannerNewYear href="https://muaban.net/wiki/nap-tien-phu-quy-toi-2025-nhan-toi-30-trieu">
        <img
          src="/images/newyear/banner-newyear-2025.png"
          alt="banner-newyear"
          onClick={onAction}
        />
      </BgBannerNewYear>

      <img
        src="/icons/20/x-circle.svg"
        alt=""
        className="close"
        onClick={onClose}
      />
    </BannerNewYearContainer>
  );
};

export default BannerNewYear;
