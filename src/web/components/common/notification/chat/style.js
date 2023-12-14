import { device } from '@/styles/break-points';
import styled from 'styled-components';

const displayMobile = `
  ${device.down.lg`
    right: 5px;
  `}
`;

export const UnreadCount = styled.span`
  position: absolute;
  right: 375px;
  top: 5px;
  background-color: #bf1d28;
  width: 22px;
  height: 16px;
  text-align: center;
  font-weight: 700;
  font-size: 10px;
  line-height: 18px;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 0.5px, 4px, 0.5px, 4px;
  border-radius: 8px;
  border: 1px;
  color: #fff;
  letter-spacing: 0rem;
  ${props => (props.config?.mobile?.header?.showChat ? displayMobile : null)}
`;
