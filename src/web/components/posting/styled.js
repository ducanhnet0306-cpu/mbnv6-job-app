import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PageContainer = styled.div`
  margin: 48px auto;
  width: 750px;
  max-width: 750px;
  overflow-x: hidden;
  ${device.down.md`
    margin: 0;
  `}
  ${device.down.lg`
  width: 100%;
  `}
  ${props => props.styledCss && `${props.styledCss}`}
`;

export const TitlePost = styled.div`
  width: 100%;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  padding: 10px 0px;
  h3 {
    font-size: 28px;
    font-weight: 700;
    color: #000000;
  }
`;
