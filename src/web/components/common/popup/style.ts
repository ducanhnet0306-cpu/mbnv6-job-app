import { size } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const ModalBackDrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  background-color: #000;
  display: none;
  opacity: 0;
  transition: opacity 0.4s ease-in;

  &.open {
    display: block;
  }

  &.opening {
    opacity: 0.3;
  }

  &.closing {
    opacity: 0;
  }

  &.sub-backdrop {
    @media (min-width: ${size.lg}px) {
      border-radius: 16px;
      box-shadow: #000 0px 0px 1px;
    }
  }
`;

interface ModalWrapperProps {
  zIndex?: number;
  isSubModal?: boolean;
  open: boolean;
}

export const ModalWrapper = styled.div<ModalWrapperProps>`
  position: fixed;
  z-index: ${props =>
    props.zIndex ? props.zIndex : props.isSubModal ? 1301 : 1300};
  inset: 0;
  display: ${props => (props.open ? 'block' : 'none')};
`;

interface ModalDialogProps {
  width?: string;
  marginTop?: string;
}

export const ModalDialog = styled.div<ModalDialogProps>`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: ${props => props.width};
  width: 100%;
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
      margin-top: 50px;
      height: calc(100% - 50px);
      max-width: 100%;

      top: 0;
      left: 0;
      transform: none;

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

interface ModalContentProps {
  height?: string;
  hasAnimation?: boolean;
}

export const ModalContent = styled.div<ModalContentProps>`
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

  ${props =>
    props.hasAnimation &&
    css`
      transform: translateY(100%);
      transition: transform 0.4s ease-in;

      &.opening {
        transform: translateY(0);
      }

      &.closing {
        transform: translateY(100%);
      }
    `}
`;

/* =====================
   Header / Body / Footer
===================== */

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
  padding: 8px 8px 24px;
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
