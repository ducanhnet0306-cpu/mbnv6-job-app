import { Resources } from '@/resources';
import styled from 'styled-components';

export const UploadImageWrapper = styled.div`
  width: ${props => (props.sizeMin ? '99px' : '100%')};
  height: ${props => (props.sizeMin ? '99px' : '109px')};
  cursor: pointer;
  border: 1px dashed ${props => (props.isError ? '#BF1D28' : '#0B74E5')};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: ${props =>
    props.isError ? 'rgba(191, 29, 40, 0.2)' : '#ECF6FE'};
  span {
    color: ${props => (props.isError ? '#BF1D28' : '#0B74E5')};
    font-size: 12px;
  }
  ${props => (props.disableBtn ? 'pointer-events: none; opacity: 0.5;' : null)}
`;

export const IconCamera = styled.div`
  width: 48px;
  height: 48px;
  background: url(${Resources.icon.staticUrl}/images/post/camera-fill-blue.svg)
    no-repeat center;
`;
export const IconAdd = styled.div`
  width: 48px;
  height: 48px;
  background: url(${Resources.icon.staticUrl}/images/post/camera-fill-blue.svg)
    no-repeat center;
`;
