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
      <BgBannerNewYear>
        <img
          src="/images/newyear-2025/banner-newyear-2025.png"
          alt="banner-newyear"
          onClick={onAction}
        />

        <img
          src="/icons/20/x-circle.svg"
          alt=""
          className="close"
          onClick={onClose}
        />
      </BgBannerNewYear>
    </BannerNewYearContainer>
  );
};

export default BannerNewYear;
