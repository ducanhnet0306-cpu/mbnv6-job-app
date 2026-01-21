import { useEffect } from 'react';
import { Constant, Resources } from '@/resources';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { storage } from '@/browser/storage';
import { Button, ButtonVariant } from '@/components/common/form';

const DISPLAY_TYPE = {
  default: 0,
  posting: 1,
  customer: 2,
  update_name: 3
};

const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 280;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: visible;
  opacity: 0.5;
`;

const ModalWrapper = styled.div`
  bottom: 0;
  right: 0;
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 300;
  visibility: visible;
  opacity: 1;
  overflow-x: hidden;
  overflow-y: auto;
  outline: 0;
`;

const ModalDialog = styled.div`
  transform: none;
  transition: transform 0.3s ease-out;
  position: relative;
  width: auto;
  margin: 60px auto;
  width: 341px;
  min-height: calc(100% - 120px);
  ${device.down.lg`
    width: 320px;
  `}
  display: flex;
  align-items: center;
`;

const ModalContent = styled.div`
  width: 341px;
  background: var(--state-white);
  padding: 16px;
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: 320px;
    margin: 0 auto;
  `}
  img {
    width: 100%;
  }
`;

const ButtonCloseWrapper = styled.button`
  position: absolute;
  background: url(${Resources.icon.staticUrl}/icons/x-button.svg) center center
    no-repeat;
  border: 0;
  cursor: pointer;
  top: 22px;
  right: 22px;
  width: 24px;
  height: 24px;
`;
const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  h2 {
    font-weight: 700;
    font-size: 15px;
    line-height: 24px;
    color: #454749;
    text-align: center;
    margin-bottom: 40px;
  }
  img {
    width: 160px;
    height: 160px;
    margin: 0 auto;
  }
  p {
    font-weight: 400;
    font-size: 15px;
    line-height: 24px;
  }
`;

const WrapperButton = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`;

const ModalContinue = ({
  setIsLoading,
  setContinuePosting,
  setRecord,
  setDisplayType,
  postByStaff,
  user
}) => {
  useEffect(() => {
    setIsLoading(false);
  }, []);

  const onRestore = async () => {
    const data = storage.getCache(Constant.storageKey.posting);
    if (data?.record) {
      const { record } = data;
      // Case đăng hộ cần xóa thông tin đã lưu liên quan user.
      // Sđt thì k cần xóa do logic phone sẽ được update theo userInfo.
      if (postByStaff) {
        record[Constant.posting.name] = user.full_name || user.phone;
      }
      setRecord(record);
    }

    setContinuePosting(false);
    setDisplayType(DISPLAY_TYPE.posting);
  };

  const onContinue = async () => {
    storage.removeCache(Constant.storageKey.posting);
    setContinuePosting(false);
    setDisplayType(DISPLAY_TYPE.posting);
  };

  return (
    <>
      <ModalBackdrop />
      <ModalWrapper>
        <ModalDialog>
          <ModalContent>
            <ContentWrapper>
              <ButtonCloseWrapper onClick={() => setContinuePosting(false)} />
              <img src={'/images/post/posting-continue.png'} alt="" />
              <p>Bạn có tin đăng đang thưc hiện</p>
              <h2>Khôi phục lại nội dung tin đăng</h2>

              <WrapperButton>
                <Button
                  variant={ButtonVariant.solidBlue}
                  type="submit"
                  onClick={onRestore}
                >
                  Khôi phục
                </Button>
                <Button
                  variant={ButtonVariant.outline}
                  type="submit"
                  onClick={onContinue}
                >
                  Tin đăng mới
                </Button>
              </WrapperButton>
            </ContentWrapper>
          </ModalContent>
        </ModalDialog>
      </ModalWrapper>
    </>
  );
};

export default ModalContinue;
