import styled from 'styled-components';

export const UploadWrapper = styled.div`
  /* width: ${props => (props.sizeMin ? '108px' : '490px')}; */
  height: ${props => (props.sizeMin ? '108px' : '148px')};
  border: 1px solid #ecedef;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const IconCamera = styled.div`
  width: 100px;
  height: 100px;
  background: url('/images/camera.png') no-repeat center;
`;
