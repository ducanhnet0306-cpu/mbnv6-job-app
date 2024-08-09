import { size } from '@/styles/break-points';
import styled from 'styled-components';

export const ModalBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: ${props =>
    props.zIndex ? props.zIndex : props.isSubModal ? 9002 : 9000};
  width: 100vw;
  height: 100vh;
  background-color: #000;
  display: none;

  &.open {
    display: block;
    opacity: 0.3;
  }

  animation: fadeIn 1s;

  @keyframes fadeIn {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 0.3;
    }
  }
`;

export const ModalWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: ${props =>
    props.zIndex ? props.zIndex : props.isSubModal ? 9003 : 9001};
  display: none;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  outline: 0;

  &.open {
    display: block;
  }
`;

export const ModalDialog = styled.div`
  position: relative;
  max-width: ${props => props.width};
  margin: 25px auto;
  display: flex;
  pointer-events: none;
  height: calc(100% - 50px);

  &.dialog-scrollable {
    > .modal-content {
      max-height: 100%;
      overflow: hidden;
    }
  }

  &.dialog-center {
    align-items: center;
  }

  &.dialog-pin-bottom,
  &.dialog-pin-bottom-70-percent {
    align-items: center;
    max-width: 400px;
  }

  @media (max-width: ${size.lg}px) {
    height: 100%;

    &.dialog-full-screen {
      margin: 0;
      width: 100vw;
      max-width: none;
      height: 100%;

      > .modal-content {
        height: 100%;
        border: 0;
        border-radius: 0;
      }
    }

    &.dialog-center {
      align-items: center;
      margin: 0 auto;
      width: 100%;
    }

    &.dialog-sub-modal {
      margin: 50px auto 0;
      height: calc(100% - 50px);
      max-width: 100%;

      > .modal-content {
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
      }
    }

    &.dialog-pin-bottom {
      align-items: end;
      margin: 0;
      max-width: 100vw;

      > .modal-content {
        height: 100%;
        max-height: ${props =>
          props.marginTop ? `calc(100% - ${props.marginTop})` : '480px'};
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
      }
    }

    &.dialog-pin-bottom-70-percent {
      align-items: end;
      margin: 0;
      max-width: 100vw;

      > .modal-content {
        max-height: calc(100% - 186px);
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
      }
    }
  }
`;

export const ModalContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  pointer-events: auto;
  background-color: #fff;
  background-clip: padding-box;
  border-radius: 16px;
  outline: 0;
  height: ${props => props.height} !important;
`;

export const ModalHeader = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  padding: 16px 12px;
  border-bottom: 1px solid rgb(236, 237, 239);

  h2.modal-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    text-align: center;
  }
`;

export const ModalBody = styled.div`
  position: relative;
  flex: 1 1 auto;
`;

export const ModalFooter = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  padding: 8px;
  padding-bottom: 24px;
  border-top: 1px solid rgb(235, 235, 240);
`;

export const BackIcon = styled.button.attrs({ type: 'button' })`
  background: url('/icons/chevron-left.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

export const CloseIcon = styled.button.attrs({ type: 'button' })`
  margin-left: 8px;
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

export const TransparentIcon = styled.div`
  width: 24px;
  height: 24px;
`;
