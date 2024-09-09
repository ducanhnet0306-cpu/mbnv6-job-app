import { Constant } from 'resources';
import styled from 'styled-components';
import { device } from 'styles/break-points';

const ModalDescriptionWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  visibility: visible;
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
`;

export const SubModalDialog = styled.div`
  position: relative;
  width: auto;
  margin: 60px auto;
  display: flex;
  align-items: center;
  min-height: calc(100% - 60px);
  width: 341px;
`;

const ModalDescriptionBackDrop = styled.div`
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

const ModalContent = styled.div`
  width: 100%;
  height: 216px;
  background: #fff;
  border-radius: 16px;
  position: relative;
`;
const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  p {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #ff641e;
  }
`;
const IconWrapper = styled.button`
  border: 0;
  cursor: pointer;
  width: 44px;
  height: 44px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    pointer-events: none;
    font-size: 15px;
    &.icon-close {
      font-size: 20px;
    }
  }
`;

const ModalContentDetail = styled.div`
  p {
    font-size: 16px;
    line-height: 24px;
    text-align: center;
  }
  .first {
    font-weight: 700;
    color: #454749;
  }
  .second {
    font-weight: 400;
    color: #454749;
  }
`;
const ModalFooter = styled.div`
  display: flex;
  position: absolute;
  bottom: 0;
  width: 100%;
  justify-content: space-between;
  margin-bottom: 16px;
  padding: 0 16px;
  button {
    background: #0671ca;
    border-radius: 24px;
    font-weight: 700;
    font-size: 16px;
    line-height: 22px;
    color: #fff;
    padding: 13px 21px;
    &.cancel {
      color: #717375;
      background: #fff;
      padding: 13px 41px;
    }
  }
`;
const ModalWarning = props => {
  const { setActiveWarning, setActive, record, setRecord } = props;
  const resetConfig = () => {
    let temp = { ...record };
    delete temp['category_id'];
    delete temp['subcategory_id'];
    setRecord(temp);
    setActiveWarning(false);
    setActive(false);
  };
  return (
    <>
      <ModalDescriptionBackDrop />
      <ModalDescriptionWrapper>
        <SubModalDialog>
          <ModalContent>
            <ModalHeader>
              <IconWrapper type="button" />
              <p>Thông báo</p>
              <IconWrapper
                type="button"
                onClick={() => setActiveWarning(false)}
              >
                <span className="icon-close"></span>
              </IconWrapper>
            </ModalHeader>
            <ModalContentDetail>
              <p className="first">Bạn chưa chọn xong danh mục</p>
              <p className="second">Bạn chắc chắn muốn quay về?</p>
            </ModalContentDetail>
            <ModalFooter>
              <button className="cancel" type="button" onClick={resetConfig}>
                Quay về
              </button>
              <button type="button" onClick={() => setActiveWarning(false)}>
                Tiếp tục chọn
              </button>
            </ModalFooter>
          </ModalContent>
        </SubModalDialog>
      </ModalDescriptionWrapper>
    </>
  );
};

export default ModalWarning;
