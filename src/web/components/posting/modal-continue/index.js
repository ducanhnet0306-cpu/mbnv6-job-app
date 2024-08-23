import { useEffect } from 'react';
import { Constant, Resources } from 'resources';
import styled from 'styled-components';
import { device } from 'styles/break-points';
import { storage } from 'browser/storage';
import { toast } from 'react-toastify';
import { postingServices } from '@/services/posting-service';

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
  h2 {
    font-weight: 400;
    font-size: 16px;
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
`;
const ButtonSubmit = styled.button`
  background: #0671ca;
  font-size: 16px;
  border-radius: 24px;
  padding: 14px;
  text-align: center;
  width: 100%;
  color: var(--state-white);
  margin-bottom: 16px;
`;
const ButtonCancel = styled.button`
  background: #ecf6fe;
  font-size: 16px;
  border-radius: 24px;
  padding: 14px;
  text-align: center;
  width: 100%;
  color: #0671ca;
`;
const ModalContinue = props => {
  const { setIsLoading, setContinuePosting, setRecord, setConfig, setType } =
    props;

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const onRestore = async () => {
    let data = storage.getCache(Constant.posting_classified.key);
    setRecord(data.record);
    // const resp = await PostingApi.getConfig({ id: data.record.flow_id });

    const resp = await postingServices.getJobPostings();

    if (resp.success) {
      let result = resp.data;

      setConfig(result);

      setContinuePosting(false);
    } else {
      toast.error(resp.error.message);
    }
    setType(1);
  };

  const onCountinue = () => {
    storage.removeCache(Constant.posting_classified.key);
    setContinuePosting(false);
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
              <h2>
                Bạn có tin đăng đang thực hiện, khôi phục lại nội dung tin đăng
              </h2>
              <ButtonSubmit onClick={onRestore}>Khôi phục</ButtonSubmit>
              <ButtonCancel onClick={onCountinue}>Đăng tin mới</ButtonCancel>
            </ContentWrapper>
          </ModalContent>
        </ModalDialog>
      </ModalWrapper>
    </>
  );
};

export default ModalContinue;
