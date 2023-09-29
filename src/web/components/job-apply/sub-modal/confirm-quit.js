import React from 'react';
import styled from 'styled-components';
import { device } from '@/styles/break-points';

const SubModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9100;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
  opacity: 0.3;
  -webkit-animation: fadeIn 1s;
  animation: fadeIn 1s;
`;

const SubModalWrapper = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  z-index: 9101;
  visibility: ${props => (props.active ? 'visible' : 'hidden')};
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: none;

  ${device.down.lg`
        display: flex;
        align-items: center;
    `}
`;

const SubModalDialog = styled.div`
  position: relative;
  width: auto;
  display: flex;
  align-items: center;

  ${device.up.lg`
        min-height: calc(100% - 60px);
        margin: 20px auto;
        max-width: 400px;
    `}
  ${device.down.lg`
        width: 100%;
    `}
`;

const SubModalContent = styled.div`
  width: 490px;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  margin: 0 auto;

  ${device.down.lg`
    width: calc(100% - 16px);
  `}
`;

const ModalHeader = styled.div`
  display: flex;
  padding: 16px 16px 0 16px;
  align-items: center;
  justify-content: end;
  width: 100%;
`;

const IconWrapper = styled.button`
  border: 0;
  cursor: pointer;
  ${props =>
    props.smaller ? 'width: 24px; height: 24px;' : 'width: 40px; height: 40px;'}
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    pointer-events: none;
    &.icon-close {
      font-size: 22px;
      ${device.down.lg`
        font-size: 20px;
      `}
    }
  }
`;

const ConfirmQuitContentWrapper = styled.div`
  padding: 0px 16px;
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  img {
    width: 240px;
    height: 240px;
  }
  p {
    color: #000;
    font-size: 14px;
    font-weight: 400;
    width: 240px;
  }
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 24px 16px 32px;

  button {
    width: calc(50% - 4px);
    height: 39px;
    text-align: center;
    font-size: 14px;
    font-weight: 700;
    border-radius: 8px;
  }

  .exit {
    color: var(--state-white);
    background-color: var(--default);
    border: none;
  }
  .recruit {
    color: var(--rug-default);
    background-color: var(--state-white);
    border: 1px solid var(--rug-default);
  }
`;

export const ModalConfirmQuit = props => {
  const { setQuit, setActive, active } = props;

  const handleExit = () => {
    setActive(false);
    setQuit(false);
  };

  return (
    <>
      <SubModalBackdrop active={active} />
      <SubModalWrapper active={active}>
        <SubModalDialog>
          <SubModalContent>
            <ModalHeader>
              <IconWrapper
                type="button"
                smaller={true}
                onClick={() => setQuit(false)}
              >
                <span className="icon-close">
                  <img src="/icons/x-button.svg" alt="" />
                </span>
              </IconWrapper>
            </ModalHeader>

            <ConfirmQuitContentWrapper>
              <img src="/icons/failure.png" alt="" />
              <p>Bạn chưa hoàn tất hồ sơ ứng tuyển. Bạn thực sự muốn thoát</p>
            </ConfirmQuitContentWrapper>

            <ModalFooter>
              <button type="button" className="exit" onClick={handleExit}>
                Thoát
              </button>
              <button
                type="button"
                className="recruit"
                onClick={() => setQuit(false)}
              >
                Tiếp tục ứng tuyển
              </button>
            </ModalFooter>
          </SubModalContent>
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};
