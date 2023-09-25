import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { device } from '@/styles/break-points';
import { bodyOverflow } from '@/utils/common';
import React, { useEffect, useRef } from 'react';
import { styled } from 'styled-components';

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

  ${props =>
    props.isActiveSubModal &&
    `${device.down.md`
    z-index: 9001;
  `}`}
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
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
    z-index: 9002;
  `}`}

  ${props =>
    props.cssWrapper &&
    `
    ${device.down.md`
      margin-top: 50px;
      border-top-left-radius: 16px;
      border-top-right-radius: 16px;
      z-index: 9002;
    `}
  `}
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

const ModalDialog = styled.div`
  transform: none;
  transition: transform 0.3s ease-out;
  position: relative;
  width: auto;
  pointer-events: none;
  max-width: calc(100% - 32px);
  margin: 50px auto;
  display: flex;
  align-items: center;
  min-height: calc(100% - 120px);
  ${props => (props.cssBody ??= null)}

  ${device.down.md`
    margin: 16px auto;
  `};
  ${props => (props.mobileFull ? modalDialogFullMobile : null)}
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
`;

const ModalBody = styled.div``;

const Modal = props => {
  const ref = useRef();

  const {
    isActive,
    isActiveSubModal,
    mobileFull,
    renderContent,
    setActive,
    setActiveSubModal,
    cssBody,
    cssWrapper
  } = props;

  //** Effects */
  useEffect(() => {
    if (isActive) {
      if (isActiveSubModal) {
        bodyOverflow(isActiveSubModal);
      } else {
        bodyOverflow(isActive);
      }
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
    if (isActive && isActiveSubModal) {
      setActiveSubModal(false);
    }

    if (isActive && !isActiveSubModal) {
      setActive(false);
    }
  });

  //** Functions */
  const _renderContent = () => {
    if (renderContent) {
      return renderContent();
    }

    return null;
  };

  return (
    <>
      <ModalBackDrop isVisible={isActive} isActiveSubModal={isActiveSubModal} />

      <ModalWrapper
        isVisible={isActive}
        isActiveSubModal={isActiveSubModal}
        cssWrapper={cssWrapper}
      >
        <ModalDialog cssBody={cssBody} mobileFull={mobileFull} ref={ref}>
          <ModalContent mobileFull={mobileFull}>
            <ModalBody>{_renderContent()}</ModalBody>
          </ModalContent>
        </ModalDialog>
      </ModalWrapper>
    </>
  );
};

export default Modal;
