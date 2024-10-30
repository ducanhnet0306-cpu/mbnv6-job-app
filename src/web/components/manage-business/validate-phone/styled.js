import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

export const ModalHeader = styled.div`
  display: flex;
  padding: 16px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  p {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #212325;
  }
  ${device.down.lg`
    padding: 10px 15px;
  `}
  border-bottom: 1px solid var(--cement-lighter);

  h6 {
    width: 100%;
    text-align: center;
    font-weight: bold;
  }
`;

export const WrapperButton = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  border-top: 1px solid #ebebf0;
  margin-top: 16px;
  > button {
    margin: 0 16px;
    margin-top: 12px;
  }

  ${device.down.lg`
    position: fixed;
    bottom: 0px;
    margin: 16px 0px;
  `}
`;
