import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ContainerV2 = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
  padding: 0;

  ${device.up.lg`
    max-width: 1184px;
  `};
`;
const ContainerWrapper = ({ children }) => {
  return <ContainerV2>{children}</ContainerV2>;
};

export default ContainerWrapper;
