import styled from 'styled-components';

export const SplitLine = styled.div`
  width: 100%;
  @media screen and (min-width: 992px) {
    height: ${props => props.heightDesktop}px;
    background-color: transparent;
  }
  @media screen and (max-width: 992px) {
    height: ${(props) => props.heightMobile}px;
    background-color: #F5F7F9;
  }
  ${(props) => props.bgrcolor ? `background-color: ${props.bgrcolor} !important;` : ""}
`;

