import styled from 'styled-components';
import { Button } from 'components/common/form';

/* Modal Title */
const TitleWrapper = styled.h6`
  color: var(--rug-darkest);
  margin-top: 16px;
`;
export const Title = () => {
  return <TitleWrapper>Xác nhận</TitleWrapper>;
};

/* Modal Content */
const ModalContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 4px;
  p {
    font-size: 16px;
    padding-bottom: 20px;
  }
`;

const ButtonWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  button {
    width: auto;
    padding: 10px 40px;
    cursor: pointer;
  }
`;
export const ModalContent = ({ setIsActive, handleNextStep }) => {
  return (
    <ModalContentWrapper>
      <p>
        Những tin đăng không có hình ảnh thường sẽ không được mọi người chú ý
        đến. Bạn vẫn muốn bỏ qua bước đăng ảnh này?
      </p>
      <ButtonWrapper>
        <Button type="button" colorStyle="outline" onClick={handleNextStep}>
          Bỏ qua
        </Button>
        <Button
          type="button"
          colorStyle="primary"
          onClick={() => setIsActive(false)}
        >
          Đăng ảnh
        </Button>
      </ButtonWrapper>
    </ModalContentWrapper>
  );
};
