import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const SpecialWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-top-right-radius: 16px;
  border-top-left-radius: 16px;
  padding: 24px 16px 16px 16px;
  background-color: ${props => (props.hasBackground ? 'unset' : '#ffffff')};

  ${device.down.lg`
    border: none;
  `}
`;
