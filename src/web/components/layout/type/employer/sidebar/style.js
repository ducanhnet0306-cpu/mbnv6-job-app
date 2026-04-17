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

export const SidebarItemsWrapper = styled.div`
  display: flex;
  gap: 4px;
  flex-direction: column;
`;

export const SidebarItemsTitle = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 0 12px;

  > span {
    font-size: 14px;
    font-weight: 600;
    line-height: 21px;
    color: #000;
  }
`;

export const SidebarItemsContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const SidebarItemWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 12px;
  cursor: pointer;
  border-bottom: 1px solid #e5e5e5;

  span {
    font-size: 14px;
    line-height: 21px;
    color: #000;
  }

  ${props => props.isActive && 'background-color: #DCF4FD;'}
  ${props => (props.isLogout && !props.isAuthorized ? 'display: none;' : '')}

  &:last-child {
    border-bottom: none;
  }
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
  gap: 8px;

  .content-rank {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    position: absolute;
    top: 0;
    left: 0;
  }
`;

export const TypeRankInfo = styled.div`
  background: ${props => props.backgroundColor};
  border-radius: 0 0 8px 0;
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
  align-items: center;
  justify-content: flex-end;

  a {
    color: #003a9b;
    cursor: pointer;
    font-size: 12px;
    line-height: 15px;
    display: flex;
    gap: 2px;
    align-items: center;
  }
`;
