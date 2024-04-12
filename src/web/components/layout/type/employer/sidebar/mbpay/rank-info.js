import React from 'react';
import { PayRankItems, PayRankMore, SidebarPay, TypeRankInfo } from '../style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { useAppContext } from '@/context';

const rankInfo = {
  1: {
    title: 'Thường',
    style: {
      backgroundColor: '#343434',
      color: '#FFFFFF',
      backgroundLine: '#2F2F2D'
    },
    imgSrc: Resources.images.loyalRankTextNormal
  },
  2: {
    title: 'Đồng',
    style: {
      backgroundColor: 'linear-gradient(90deg, #7F6742 51.6%, #614819 100%)',
      color: '#FFFFFF',
      backgroundLine: '#4E3B11'
    },
    imgSrc: Resources.images.loyalRankTextBronze
  },
  3: {
    title: 'Bạc',
    style: {
      backgroundColor: 'linear-gradient(90deg, #DBE0DE 57.13%, #B4B7B6 100%)',
      color: '#1B2836',
      backgroundLine: '#A1A4A3'
    },
    imgSrc: Resources.images.loyalRankTextSilver
  },
  4: {
    title: 'Vàng',
    style: {
      backgroundColor: 'linear-gradient(90deg, #F4DE74 54.23%, #ECC646 100%)',
      color: '#1B2836',
      backgroundLine: '#E9CB4E'
    },
    imgSrc: Resources.images.loyalRankTextGold
  },
  5: {
    title: 'Bạch Kim',
    style: {
      backgroundColor: 'linear-gradient(90deg, #59A0B1 39.87%, #3C6B7A 100%)',
      color: '#FFFFFF',
      backgroundLine: '#48707A'
    },
    imgSrc: Resources.images.loyalRankTextPlatinum
  },
  6: {
    title: 'Kim Cương',
    style: {
      backgroundColor: 'linear-gradient(90deg, #E39AED 39.87%, #9F73E5 100%)',
      color: '#FFFFFF',
      backgroundLine: '#6E5995'
    },
    imgSrc: Resources.images.loyalRankTextDiamond
  }
};

const WrapperSidebarPay = ({ loyalty }) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const currentRank = rankInfo[loyalty?.loyalty_id];

  return (
    <SidebarPay ismobile={isMobile}>
      <PayRankItems ismobile={isMobile}>
        <p>Ví MBPay</p>

        {!isMobile && (
          <PayRankMore ismobile={isMobile}>
            <span onClick={() => router.push(Resources.mbnPages.mbpay)}>
              Xem chi tiết ví
            </span>
          </PayRankMore>
        )}
      </PayRankItems>
      {currentRank && (
        <div className="content-rank">
          <TypeRankInfo {...currentRank.style}>
            <div className="line" />
            <div className="logo-container">
              <img src={Resources.images.mbpayLogo} alt="rank-default" />
            </div>
            <div className="text-image">
              <img src={currentRank.imgSrc} alt="rank" />
            </div>
          </TypeRankInfo>

          {isMobile && (
            <PayRankMore ismobile={isMobile}>
              <span onClick={() => router.push(Resources.mbnPages.mbpay)}>
                Xem chi tiết ví
              </span>
            </PayRankMore>
          )}
        </div>
      )}
    </SidebarPay>
  );
};

export default WrapperSidebarPay;
