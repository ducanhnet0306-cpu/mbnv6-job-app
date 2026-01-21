import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
  padding: 0;

  ${device.up.lg`
    max-width: 1136px;
  `};
`;
const ContainerWrapper = ({ children }) => {
  return <Container>{children}</Container>;
};

export default ContainerWrapper;
