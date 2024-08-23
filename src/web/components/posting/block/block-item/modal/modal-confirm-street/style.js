import styled from 'styled-components';
import { Button } from 'components/common/form';

const TitleWrapper = styled.h6`
  color: var(--rug-darkest);
  margin-top: 20px;
`;

export const TitleModal = () => {
  return <TitleWrapper>Xác nhận</TitleWrapper>;
};

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin: -8px 10px 20px 10px;
`;

const ButtonWrapper = styled.div`
  width: 100%;
  display: flex;
  margin-top: 16px;
  button {
    border-radius: 8px;
    font-weight: 700;
    font-size: 15px;
    height: 40px;
    cursor: pointer;
    &:first-child {
      margin-right: 10px;
    }
  }
`;

export const ModalContent = props => {
  const { cancelModal, streetName, addMoreStreet } = props;

  const handleClickAdd = () => {
    addMoreStreet();
    cancelModal();
  };

  const handleClickBack = () => {
    cancelModal();
  };

  return (
    <ContentWrapper>
      <p>Bạn có muốn thêm đường {streetName} vào danh sách? </p>
      <ButtonWrapper>
        <Button type="button" onClick={handleClickBack} colorStyle="outline">
          Bỏ qua
        </Button>
        <Button type="button" colorStyle="primary" onClick={handleClickAdd}>
          Xác nhận
        </Button>
      </ButtonWrapper>
    </ContentWrapper>
  );
};
