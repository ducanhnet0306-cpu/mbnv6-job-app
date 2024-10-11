import { Resources } from 'resources';
import styled from 'styled-components';
import { device } from 'styles/break-points';

export const ContentModal = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 16px;
`;

const IconVerify = `${Resources.images.staticUrl}/images/post/verify-bussiness.png`;
export const Logo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;

  .logo {
    background-image: url(${IconVerify});
    background-size: contain;
    width: 200px;
    height: 200px;

    ${device.down.lg`
    width: 120px;
    height: 120px;
  `}
  }
`;

export const Content = styled.div`
  font-size: 14px;
  color: #000000;
  font-weight: 400;
  text-align: center;
`;

export const WrapperButton = styled.div`
  width: 100%;
  margin: 8px 0px;
  display: flex;
  align-items: center;
  justify-content: center;
  button {
    max-width: 480px;
    background-color: #02296a;
    border-radius: 8px;
    padding: 9px 59px;
    font-weight: 700;
    font-size: 15px;
    line-height: 22px;
    color: #ffffff;
  }
`;
