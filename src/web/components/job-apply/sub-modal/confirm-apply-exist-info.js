import styled from 'styled-components';
import { device } from 'styles/break-points';
import { Resources } from 'resources';

const ModalHeader = styled.div`
  display: flex;
  padding: 8px;
  align-items: center;
  justify-content: end;
  width: 100%;
`;

const SubModalWrapper = styled.div`
  position: fixed;
  left: 0;
  z-index: 9002;
  visibility: visible;
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
  top: 0;
  ${device.down.lg`
    display: flex;
    align-items: center;
  `}
`;

export const SubModalDialog = styled.div`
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

export const SubModalContent = styled.div`
  width: 100%;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: calc(100% - 16px);
  `}
  margin: 0 auto;
`;

const SubModalBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: visible;
  opacity: 0.3;
  -webkit-animation: fadeIn 1s;
  animation: fadeIn 1s;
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
    width: 250px;
    height: 250px;
  }
  p {
    color: #000;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    width: 250px;
  }
`;

const ModalFooter = styled.div`
  padding: 24px 16px 32px;
  button {
    width: 100%;
    margin-top: 8px;
    height: 39px;
    text-align: center;
    font-size: 15px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
    border-radius: 8px;
  }
  .accept {
    color: var(--state-white);
    background-color: var(--rug-default);
    border: none;
  }
  .exit {
    color: #27272a;
    background-color: var(--state-white);
  }
`;

export const ConfirmApplyExistInfoModal = props => {
  const { setActive, callback } = props;

  const handleApply = () => {
    callback();
    setActive(false);
  };

  return (
    <>
      <SubModalBackDrop />
      <SubModalWrapper>
        <SubModalDialog>
          <SubModalContent>
            <ModalHeader>
              <IconWrapper
                type="button"
                smaller={true}
                onClick={() => setActive(false)}
              >
                <span className="icon-close"></span>
              </IconWrapper>
            </ModalHeader>
            <ConfirmQuitContentWrapper>
              <img
                src={`${Resources.images.staticUrl}/images/account/posting-continue.png`}
                alt=""
              />
              <p>
                Có hồ sơ ứng tuyển thuộc tài khoản này Bạn có muốn khôi phục
                thông tin cũ?
              </p>
            </ConfirmQuitContentWrapper>
            <ModalFooter>
              <button className="accept" type="button" onClick={handleApply}>
                Khôi phục
              </button>
              <button
                className="exit"
                type="button"
                onClick={() => setActive(false)}
              >
                Không, vẫn giữ thông tin mới
              </button>
            </ModalFooter>
          </SubModalContent>
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};
