import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const HamburgerMenuWrapper = styled.button.attrs({ type: 'button' })`
  flex: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  background-color: var(--gray30);
  position: relative;
  display: flex;

  img {
    margin: auto;
  }

  ${device.up.lg`
    display: none;
  `}
`;

export const NotiNum = styled.div`
  position: absolute;
  top: -6px;
  right: -6px;

  font-size: 10px;
  color: #ffffff;
  line-height: 15px;
  font-weight: 700;

  padding: 0px 4px;
  background-color: #ff424f;
  border-radius: 8px;
  border: 1px solid white;
`;

export const BadgeHot = styled.div`
  position: absolute;
  top: -6px;
  right: -12px;

  font-size: 10px;
  color: #ffffff;
  line-height: 15px;
  font-weight: 700;

  padding: 0px 4px;
  background-color: #ff424f;
  border-radius: 8px;
  border: 1px solid white;
`;
