import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const SidebarWrapper = styled.div`
  ${device.down.lg`
    display: none;
  `}
`;

export const SidebarFlex = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const AccountName = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;

  img {
    border-radius: 50%;
  }
`;

export const NameWrapper = styled.div`
  display: flex;
  flex-direction: column;

  .name-title {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }

  .full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    width: 152px;
  }
`;

const LineWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 16px;

  .dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background-color: #b1b3b5;
  }

  .line {
    height: 1px;
    width: 100%;
    background-color: #b1b3b5;
  }
`;

export const LineDot = () => {
  return (
    <LineWrapper>
      <div className="dot"></div>
      <div className="line"></div>
      <div className="dot"></div>
    </LineWrapper>
  );
};

export const ButtonClassified = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  background-color: #02296a;
  padding: 8px 0;
  border-radius: 8px;
  margin: 0 16px;
  cursor: pointer;

  .title {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: #ffffff;
  }
`;

export const SidebarItemsWrapper = styled.div`
  display: flex;
  gap: 4px;
  flex-direction: column;
`;

export const SidebarItemsTitle = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  padding: 0 16px;
`;

export const SidebarItemsContent = styled.div`
  margin: 0 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const SidebarItemWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;

  span {
    font-size: 14px;
    line-height: 21px;
  }

  ${props =>
    props.isActive && 'background-color: #DCF4FD; span {font-weight: 700;}'}
  ${props => (props.isLogout && !props.isAuthorized ? 'display: none;' : '')}
`;

export const WelcomeContent = styled.div`
  height: 40px;
  padding: 0 16px;
  display: flex;
  align-items: center;

  span {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
  }
`;

export const SidebarPay = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0 16px;
  gap: 8px;

  .content-rank {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

export const PayRankItems = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  p {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #000000;
  }
`;

export const TypeRankInfo = styled.div`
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

export const PayRankMore = styled.div`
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

export const SidebarOptions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
`;

export const Badge = styled.div`
  border-radius: 8px;
  padding: 0.5px 4px;
  text-align: center;
  background-color: #d93843;
  font-size: 10px;
  font-weight: 400;
  line-height: 15px;
  color: #ffffff;
  margin-right: 8px;
  position: relative;
  width: 74px;
  &::before {
    position: absolute;
    content: ' ';
    width: 12px;
    height: 12px;
    background: url('/icons/16/reward-flower.svg') center center no-repeat;
    left: -2px;
    top: -3px;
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
