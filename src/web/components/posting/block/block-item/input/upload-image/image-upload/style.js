import { Constant, Resources } from '@/resources';
import styled, { keyframes } from 'styled-components';

export const ImageUploadBlock = styled.div`
  max-width: 99px;
  height: 99px;
  width: 30%;
  ${props =>
    props.status == Constant.upload.image.status.success
      ? 'border: none;'
      : `border: 1px dashed var(${
          props.status == Constant.upload.image.status.error
            ? '--state-negative'
            : '--light'
        });`}
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${props =>
    props.status == Constant.upload.image.status.error
      ? 'rgba(237, 111, 103, 0.2)'
      : 'var(--lightest)'};
  position: relative;
  overflow: hidden;
  margin-bottom: 10px;
  p {
    font-size: 12px;
    font-weight: 700;
    color: var(--state-negative);
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  margin-right: 6px;
  :hover {
    cursor: move;
  }
  border: 1px solid #dadcdf;
`;

export const ButtonRemove = styled.div`
  width: 30px;
  height: 30px;
  position: absolute;
  cursor: pointer;
  top: 6px;
  right: 5px;
  &::before {
    content: '';
    width: 10px;
    height: 10px;
    background: url(${Resources.icon.staticUrl}/icons/x-button.svg) no-repeat
      center;
    position: absolute;
    right: 10px;
    top: 10px;
    z-index: 2;
  }
  &:after {
    content: '';
    position: absolute;
    background-color: var(--state-white);
    width: 22px;
    height: 22px;
    right: 4px;
    top: 4px;
    border-radius: 50%;
    z-index: 1;
  }
`;

export const IconError = styled.div`
  width: 20px;
  height: 20px;
  background: url(${Resources.icon.staticUrl}/icons/error-icon.svg) no-repeat
    center;
`;

export const ProgressBarWrapper = styled.div`
  width: 76px;
  border-radius: 3px;
  background-color: var(--state-base);
`;

const fillBar = keyframes`
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
`;

export const ProgressBar = styled.div`
  width: 50%;
  height: 6px;
  border-radius: 3px;
  background-color: var(--default);
  animation: ${fillBar} 3s infinite;
`;

export const ButtonEdit = styled(ButtonRemove)`
  top: unset;
  bottom: 10px;
  left: 6px;
  &::before {
    content: '';
    width: 14px;
    height: 14px;
    background: url(${Resources.icon.staticUrl}/icons/edit-icon.svg) no-repeat
      center;
    background-size: 14px;
    position: absolute;
    right: 8px;
    top: 8px;
  }
`;

export const ButtonMove = styled(ButtonRemove)`
  left: 6px;
  &::before {
    content: '';
    width: 16px;
    height: 16px;
    background: url(${Resources.icon.staticUrl}/images/move.png) no-repeat
      center;
    background-size: 24px;
    position: absolute;
    right: 7px;
    top: 7px;
    opacity: 0.8;
  }
`;

export const BgrNote = styled.div`
  position: absolute;
  bottom: 6px;
  right: 6px;
  background: rgba(69, 71, 73, 0.8);
  border-radius: 10px;
  color: #fff;
  font-size: 11px;
  padding: 2px 4px;
`;
