import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;
export const CallButton = styled.button`
  width: 100%;
  height: 40px;
  background-color: #084ab9;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  position: relative;

  a {
    text-align: center;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  &::before {
    content: url('/icons/phone-white.svg');
  }
`;

export const Loading = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  position: absolute;
  top: 0;
  z-index: 10;
`;

export const CandidateContent = styled.div`
  display: flex;
  gap: 16px;
  flex-direction: column;

  ${device.down.lg`
    background-color: #fff;
    padding: 16px 12px;
    height: calc(100vh - 200px);
  `}
`;
