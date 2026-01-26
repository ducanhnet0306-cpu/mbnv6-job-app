import styled from 'styled-components';

export const SplitLine = ({ heightDesktop, heightMobile, bgrcolor = '' }) => (
  <StyledSplitLine
    heightDesktop={heightDesktop}
    heightMobile={heightMobile}
    bgrcolor={bgrcolor}
  />
);

const StyledSplitLine = styled.div`
  width: 100%;
  @media screen and (min-width: 992px) {
    height: ${props => props.heightDesktop}px;
    background-color: transparent;
  }
  @media screen and (max-width: 992px) {
    height: ${props => props.heightMobile}px;
    background-color: #f5f7f9;
  }
  ${props =>
    props.bgrcolor ? `background-color: ${props.bgrcolor} !important;` : ''}
`;

export const LineHR = styled.div`
  border-bottom: 1px solid #ecedef;
`;
