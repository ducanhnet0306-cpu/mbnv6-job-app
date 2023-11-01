import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { device, size } from '@/styles/break-points';
import { bodyOverflow } from '@/utils/common';
import React, { useEffect, useRef } from 'react';
import { css, styled } from 'styled-components';
import PropTypes from 'prop-types';

const ModalBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9000;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: ${props => (props.isVisible ? 'visible' : 'hidden')};
  opacity: ${props => (props.isVisible ? '0.3' : '0')};
  animation: fadeIn 1s;

  @keyframes fadeIn {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 0.3;
    }
  }

  ${props => props.isActiveSubModal && `z-index: 9001;`}
`;

/** Modal mobile pin bottom, set lại height (100vh) vì browser có thanh navigation. */
const PinBottomModalWrapperCss = css`
  ${device.down.lg`
    height: 100%;
  `}
`;
const ModalWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9001;
  visibility: ${props => (props.isVisible ? 'visible' : 'hidden')};
  opacity: ${props => (props.isVisible ? '1' : '0')};
  width: 100%;
  height: 100%;
  outline: 0;
  transition: 0.1s linear;
  overflow-x: hidden;
  overflow-y: auto;
  transition: 0.1s linear;

  ${device.down.md` 
    width: 100vw;
    height: 100vh;
  `}

  ${props =>
    props.isActiveSubModal &&
    `${device.down.md`
    margin-top: 50px;
    height: calc(100% - 50px);
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
    z-index: 9002;
  `}`}

  ${props =>
    props.cssWrapper &&
    `
    ${device.down.md`
      margin-top: 50px;
      height: calc(100% - 50px);
      border-top-left-radius: 16px;
      border-top-right-radius: 16px;
      z-index: 9002;
    `}
  `}

  ${props => props.mobilePinBottom && PinBottomModalWrapperCss}
`;

const modalDialogFullMobile = `
  ${device.down.lg`
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
    min-height: 100%;
  `}
`;

const modalDialogFullContent = `
  ${device.down.lg`
    min-height: 100vh;
  `}
`;

const pinBottomCss = css`
  @media (max-width: ${size.lg}px) {
    height: 480px;
    min-height: unset;
    position: absolute;
    bottom: 0;
    margin: 0;
  }
`;

const ModalDialog = styled.div`
  transform: none;
  transition: transform 0.3s ease-out;
  position: relative;
  width: auto;
  pointer-events: none;
  max-width: calc(100% - 32px);
  margin: 50px auto;
  display: flex;
  align-items: ${props => props.alignCenter && 'center'};
  min-height: ${props => props.alignCenter && 'calc(100% - 120px)'};
  ${props => (props.cssBody ??= null)}

  ${device.down.md`
    margin: 16px auto;
  `};
  ${props => (props.mobileFull ? modalDialogFullMobile : null)}

  ${props => props.mobilePinBottom && pinBottomCss}
`;

const ModalContent = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  pointer-events: auto;
  background-color: #fff;
  background-clip: padding-box;
  outline: 0;

  ${device.up.lg`
        border-radius: 16px;
    `}

  ${props =>
    props.mobileFull ? modalDialogFullContent : `border-radius: 16px;`}

  ${props =>
    props.isActiveSubModal &&
    `${device.down.md`
      min-height: 100%;
    `}`}
`;

export const ModalFooter = styled.div`
  position: sticky;
  bottom: 0;
  background-color: #ffffff;
  z-index: 999;
  border-top: solid 1px #ebebf0;
  padding: 12px 16px 24px 16px;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;

  ${device.down.lg`
    width: 100%;
    position: fixed;
    padding: 8px 8px 24px 8px;
  `}
`;

const Modal = ({
  isActive,
  isActiveSubModal,
  mobileFull,
  renderContent,
  setActive,
  setActiveSubModal,
  cssBody,
  cssWrapper,
  closeWhenClickOutside,
  mobilePinBottom,
  alignCenter
}) => {
  const ref = useRef();

  //** Effects */
  useEffect(() => {
    if (isActive) {
      if (isActiveSubModal) {
        bodyOverflow(isActiveSubModal);
      } else {
        bodyOverflow(isActive);
      }
    } else {
      bodyOverflow(false);
    }
  }, [isActive, isActiveSubModal]);

  useEffect(() => {
    return () => {
      if (!isActiveSubModal) {
        bodyOverflow(false);
      }
    };
  }, []);

  // Click outside modal will close modal
  useOnClickOutside(ref, () => {
    if (closeWhenClickOutside) {
      if (isActive && isActiveSubModal) {
        setActiveSubModal(false);
      }

      if (isActive && !isActiveSubModal) {
        setActive(false);
      }
    }
  });

  //** Functions */
  const _renderContent = () => {
    if (renderContent) {
      return renderContent();
    }

    return null;
  };

  if (mobilePinBottom) {
    mobileFull = false;
  }

  return (
    <>
      <ModalBackDrop isVisible={isActive} isActiveSubModal={isActiveSubModal} />

      <ModalWrapper
        isVisible={isActive}
        isActiveSubModal={isActiveSubModal}
        cssWrapper={cssWrapper}
        mobilePinBottom={mobilePinBottom}
      >
        <ModalDialog
          cssBody={cssBody}
          mobileFull={mobileFull}
          mobilePinBottom={mobilePinBottom}
          alignCenter={alignCenter}
          ref={ref}
        >
          <ModalContent
            mobileFull={mobileFull}
            isActiveSubModal={isActiveSubModal}
          >
            <div>{_renderContent()}</div>
          </ModalContent>
        </ModalDialog>
      </ModalWrapper>
    </>
  );
};

Modal.propTypes = {
  /** Cho phép đóng modal khi click ra ngoài modal.
   * @default true
   */
  closeWhenClickOutside: PropTypes.bool,
  isActive: PropTypes.bool,
  isActiveSubModal: PropTypes.bool,
  mobileFull: PropTypes.bool,
  renderContent: PropTypes.func,
  setActive: PropTypes.func,
  setActiveSubModal: PropTypes.func,
  /** Cờ xác định mobile hiển thị pin bottom, cách top 30%. */
  mobilePinBottom: PropTypes.bool,
  alignCenter: PropTypes.bool
};

Modal.defaultProps = {
  closeWhenClickOutside: true,
  isActive: false,
  isActiveSubModal: false,
  mobileFull: true,
  renderContent: () => void 0,
  setActive: () => void 0,
  setActiveSubModal: () => void 0,
  alignCenter: false
};

export default Modal;
