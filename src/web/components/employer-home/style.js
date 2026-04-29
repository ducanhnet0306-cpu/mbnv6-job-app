import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import { RankInfo } from '@/utils/common';
import styled from 'styled-components';

export const EmployerWrapper = styled.div`
  background-color: #fff;
  min-height: calc(100vh - 74px);
  margin-bottom: 25px;
`;

export const EmployerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 12px;
`;

export const UserInfo = styled.div`
  margin-top: 8px;
  padding: 0 12px;
  display: flex;
  gap: 16px;

  .avatar {
    width: 54px;
    height: 54px;
    border-radius: 50%;
  }

  span {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #000;

    &.full-name {
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
    }
  }
`;

export const UnauthorizeContent = styled.div`
  margin-top: 8px;
  padding: 0 12px;
  height: 54px;

  span {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #000;
  }

  .sign-in {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: var(--default);
    text-decoration: underline;
    width: fit-content;
  }
`;

export const UtilityWrapper = styled.div`
  padding: 24px 12px 8px;
  display: flex;
  gap: 8px;
  justify-content: space-between;
`;

export const UltilityItem = styled.div`
  width: 106.67px;
  background: url(${props => props.bgImg}) center no-repeat;
  padding: 16px 0;
  border-radius: 8px;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;

  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    width: 52px;
    height: 52px;
    background-color: #fff;
    position: relative;

    img {
      width: 28px;
      height: 28px;
    }
  }

  span.name {
    max-width: calc(100% - 36px);
    font-size: 12px;
    font-weight: 700;
    line-height: 20px;
    color: #fff;
    text-align: center;
  }
`;

export const Bagde = styled.div`
  display: flex;
  padding: 0.5px 4px;
  background-color: #ff424f;
  border-radius: 8px;
  color: #fff;
  position: absolute;
  top: 0;
  right: 0;

  span {
    font-size: 10px;
    font-weight: 700;
    line-height: 15px;
  }
`;

export const MBPayWrapper = styled.div`
  padding: 0 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3.title {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: var(--gray70);
  }
`;

export const MBPayContent = styled.div`
  background: url('/images/menus/mbpay_bgr.png') center no-repeat;
  background-size: 100% 100%;
  background-color: #f4f3f6;
  box-shadow: 0px 1px 4px 0px #00000029;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-radius: 8px;
  height: 159px;
`;

export const MBPayBalance = styled.div`
  display: flex;

  .balance-item {
    width: 50%;
    height: 57px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 16px;

    &.bonus {
      margin-left: 24px;
    }

    span.title {
      font-size: 12px;
      font-weight: 400;
      line-height: 18px;
      color: var(--gray70);
    }

    h2.balance {
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
      color: #000;
    }
  }
`;

export const UnauthorizeMBPayContent = styled.div`
  border-radius: 8px;
  box-shadow: 0px 1px 4px 0px #00000029;
  padding: 12px 0;
`;

export const MBPayMenu = styled.div`
  display: flex;
  gap: 8px;
  padding: 8px 0;

  .menu-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 25%;

    > img {
      width: 32px;
      height: 32px;
    }

    &.auth > img {
      width: 24px;
      height: 24px;
    }

    > span {
      max-width: 60px;

      font-size: 12px;
      font-weight: 400;
      line-height: 16px;
      color: #000;
      text-align: center;
    }

    .sale {
      background-color: #d93843;
      border-radius: 8px;
      padding: 0.5px 4px;
      color: #fff;
      font-size: 10px;
      line-height: 15px;
      text-align: center;
      position: relative;
      &::before {
        position: absolute;
        content: ' ';
        width: 12px;
        height: 12px;
        background: url('/icons/16/reward-flower.svg') center center no-repeat;
        left: -2px;
        top: -3px;
      }
    }
  }
`;

export const PersonalWrapper = styled.div`
  padding: 0 12px;
  display: flex;
  flex-direction: column;
  gap: 5px;

  h3.title {
    display: flex;
    gap: 4px;
    align-items: center;
    > span {
      font-size: 15px;
      font-weight: 700;
      line-height: 23px;
      color: #000;
    }
  }
`;

export const PersonalMenu = styled.div`
  padding: 6.5px 0px;
  display: flex;
  gap: 8px;
  align-items: center;
  border-bottom: solid 1px #ecedef;

  img.icon {
    width: 24px;
    height: 24px;
  }

  span.name {
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    color: #000;
  }

  .arrow {
    margin-left: auto;
    width: 16px;
    height: 16px;
  }

  &:last-child {
    border-bottom: none;
  }
`;
export const DepositBadge = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.5px 5.5px;
  height: 16px;
  background-color: #ef4444;
  text-align: center;
  font-size: 10px;
  font-weight: 700;
  line-height: 15px;
  text-transform: capitalize;
  color: var(--state-white);
  border-radius: 8px;
`;

// Rank info. //
const SidebarPay = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;

  .content-rank {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

const PayRankItems = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  p {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #64646d;
  }
`;

const TypeRankInfo = styled.div`
  background: ${props => props.backgroundColor};
  border-radius: 4px;
  overflow: hidden;
  position: relative;
  width: fit-content;
  height: 24px;
  img {
    object-fit: cover;
    width: auto;
    height: auto;
  }
  .logo-container,
  .line {
    position: absolute;
    height: 100%;
  }
  .logo-container {
    width: 54px;
    background: #1d1f2d;
    padding: 4px 9px 6px 4px;
    clip-path: polygon(0 0, 100% 0%, 82% 100%, 0% 100%);
  }
  .line {
    width: 57px;
    background-color: ${props => props.backgroundLine};
    clip-path: polygon(0 0, 100% 0%, 85% 100%, 0% 100%);
  }
  .text-image {
    padding: 0 8px 0 61px;
    display: flex;
    align-items: center;
    height: 100%;
  }
`;

const PayRankMore = styled.div`
  display: flex;

  a {
    color: #000000;
    cursor: pointer;
    font-size: 12px;
    text-decoration: underline;
    font-weight: 400;
    line-height: 18px;
  }
`;

export const EmployerRankInfo = () => {
  const {
    state: {
      user: { loyalty }
    }
  } = useAppContext();

  const currentRank = RankInfo[loyalty?.loyalty_id];

  return (
    <SidebarPay>
      <PayRankItems>
        <p>Ví MBPay</p>
      </PayRankItems>

      <div className="content-rank">
        {currentRank && (
          <TypeRankInfo {...currentRank.style}>
            <div className="line" />
            <div className="logo-container">
              <img src={Resources.images.mbpayLogo} alt="rank-default" />
            </div>
            <div className="text-image">
              <img src={currentRank.imgSrc} alt="rank" />
            </div>
          </TypeRankInfo>
        )}

        <PayRankMore>
          <a href={Resources.mbnPages.mbpay} target="_blank">
            Xem chi tiết ví
          </a>
        </PayRankMore>
      </div>
    </SidebarPay>
  );
};
