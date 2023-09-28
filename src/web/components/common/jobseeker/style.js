import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PageContainer = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  margin: 32px 0;

  ${device.down.lg`
    padding: 0;
    margin: 0;
  `}
`;
