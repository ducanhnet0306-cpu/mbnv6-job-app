import { Constant } from '@/resources';
import styled, { keyframes } from 'styled-components';

export const ImageUploadedBlock = styled.div`
  width: 108px;
  height: 108px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
  margin-bottom: 10px;
  margin-right: 6px;
  z-index: 1;
  background-color: ${props =>
    props.status == Constant.upload.image.status.error
      ? 'rgba(237, 111, 103, 0.2)'
      : 'var(--lightest)'};

  ${props =>
    props.status == Constant.upload.image.status.success
      ? 'border: none;'
      : `border: 1px solid var(${
          props.status == Constant.upload.image.status.error
            ? '--state-negative'
            : '--light'
        });`}

  p {
    width: 100%;
    height: 100%;
    color: var(--state-negative);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  :hover {
    cursor: move;
  }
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
    position: absolute;
    right: 10px;
    top: 10px;
    z-index: 3;
    background: url('/icons/x-button.svg') no-repeat center;
    cursor: pointer;
  }

  &::after {
    content: '';
    position: absolute;
    background-color: var(--state-white);
    width: 22px;
    height: 22px;
    right: 4px;
    top: 4px;
    border-radius: 50%;
    z-index: 2;
  }
`;

export const ButtonMove = styled(ButtonRemove)`
  left: 6px;

  &::before {
    content: '';
    width: 16px;
    height: 16px;
    background-size: 24px;
    background: url('/images/move.png') no-repeat center;
    position: absolute;
    right: 7px;
    top: 7px;
    opacity: 0.8;
  }
`;

export const IconError = styled.div`
  height: 20px;
  width: 20px;
  background: url('/icons/error-icon.svg') no-repeat center;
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
    background: url('/icons/edit-icon.svg') no-repeat center;
    background-size: 14px;
    position: absolute;
    right: 8px;
    top: 8px;
    cursor: pointer;
  }
`;
