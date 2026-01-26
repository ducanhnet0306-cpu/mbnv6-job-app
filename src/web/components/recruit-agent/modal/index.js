import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { useRouter } from 'next/router';
import { Button, ButtonVariant } from '@/components/common/form';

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
  width: 100%;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: calc(100% - 16px);
  `}
  margin: 0 auto;
`;

const ModalContent = styled.div`
  padding: 0 16px 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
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
  padding: 0 16px;
  text-align: center;
  h2 {
    font-size: 18px;
    font-weight: 700;
    line-height: 150%;
    color: #000;
    margin-bottom: 24px;
  }
  p {
    color: #000;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    .special {
      font-weight: 700;
    }
  }
`;

const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

export const ConfirmSwitchAccountModal = ({
  setActive,
  data,
  onResolvedHandler
}) => {
  const router = useRouter();

  const handleCancel = () => {
    router.replace('/');
    setActive(false);
  };

  const handleChangeAccount = () => {
    onResolvedHandler(data);
  };

  return (
    <>
      <SubModalBackDrop />
      <SubModalWrapper>
        <SubModalDialog>
          <SubModalContent>
            <ModalHeader>
              <CloseIcon onClick={handleCancel} />
            </ModalHeader>

            <ModalContent>
              <ConfirmQuitContentWrapper>
                <h2>Xác nhận tài khoản</h2>
                <p>
                  Đang đăng nhập tài khoản khác, bạn có muốn chuyển sang tài
                  khoản <span className="special">{data.phone ?? ''}</span>
                </p>
              </ConfirmQuitContentWrapper>

              <Button
                variant={ButtonVariant.solidBlue}
                onClick={handleChangeAccount}
              >
                Chuyển sang tài khoản {data.phone ?? ''}
              </Button>

              <Button variant={ButtonVariant.ghost} onClick={handleCancel}>
                Tiếp tục tài khoản hiện tại
              </Button>
            </ModalContent>
          </SubModalContent>
        </SubModalDialog>
      </SubModalWrapper>
    </>
  );
};
