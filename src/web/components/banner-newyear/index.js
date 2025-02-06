import React from 'react';
import { BannerNewYearContainer, BgBannerNewYear } from './style';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { useAppContext } from '@/context';

const BannerNewYear = ({ isShow, setIsShow }) => {
  const router = useRouter();
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  const onClose = () => {
    setIsShow(false);
  };

  const onAction = () => {
    const returnUrl = `${Resources.url.rootUrl}${router.pathname}`;
    if (authorized) {
      if (self?.has_deposit_reward) {
        router.push(Resources.mbnPages.deposit({ returnUrl: returnUrl }));
      } else {
        router.push(
          'https://muaban.net/wiki/nap-tien-phu-quy-toi-2025-nhan-toi-30-trieu'
        );
      }
    } else {
      router.push(Resources.mbnPages.login(router.asPath));
    }
  };

  return (
    <BannerNewYearContainer isShow={isShow}>
      <BgBannerNewYear onClick={onAction}>
        <img
          src="/images/newyear/banner-newyear-2025.png"
          alt="banner-newyear"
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
