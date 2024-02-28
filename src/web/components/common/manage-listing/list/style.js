import styled from 'styled-components';

export const StatusWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: ${props => props.color};
  }
`;

export const Circle = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${props => props.color};
`;
