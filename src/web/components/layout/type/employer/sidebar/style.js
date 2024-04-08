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
    width: fit-content;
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
