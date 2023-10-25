import { storage } from '@/browser/storage';
import {
  Button,
  ButtonVariant,
  CheckBoxBig,
  Label
} from '@/components/common/form';
import Modal from '@/components/common/modal';
import { Constant } from '@/resources';
import { size } from '@/styles/break-points';
import styled from 'styled-components';

const ModalWrapper = styled.div`
  background-color: #fff;
  border-radius: 16px;
`;

const Content = styled.div`
  position: relative;
  padding: 32px 16px;
  text-align: center;

  .close-button {
    position: absolute;
    top: 16px;
    right: 16px;
  }

  h3 {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  img {
    margin-bottom: 24px;
  }
`;

const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const CheckboxWrapper = styled.div`
  display: flex;
  align-items: center;
  padding-top: 20px;

  label {
    font-size: 14px;
    font-weight: 400;
  }
`;

export const ConfirmViewModal = ({
  onClose,
  onConfirm,
  quantity,
  openConfirmView
}) => {
  const onChange = e => {
    const checked = e.target.checked;
    storage.setCache(Constant.storageKey.hiddenConfirmViewCandidate, checked);
  };

  const onClickConfirm = () => {
    onClose();
    onConfirm(0);
  };

  return (
    <Modal
      isActive={openConfirmView}
      isActiveSubModal={openConfirmView}
      setIsActive={v => (v ? onClose() : () => void 0)}
      mobileFull={false}
      cssBody={`
        max-width: 400px;

        @media (max-width: ${size.lg}px) {
          max-width: 344px;
        }
      `}
      renderContent={() => (
        <ModalWrapper>
          <Content>
            <div className="close-button">
              <CloseIcon onClick={onClose} />
            </div>
            <h3>Bạn còn {quantity} lượt xem hồ sơ ứng viên </h3>
            <img
              alt="Confirm view candidate"
              src="/images/confirm-view-candidate.png"
            />

            <Button variant={ButtonVariant.solidBlue} onClick={onClickConfirm}>
              Mua hồ sơ
            </Button>

            <CheckboxWrapper>
              <CheckBoxBig
                id="hidden_confirm_view"
                type="checkbox"
                onChange={onChange}
              />
              <Label htmlFor="checkedSaveDel">Không hiển thị lại</Label>
            </CheckboxWrapper>
          </Content>
        </ModalWrapper>
      )}
    />
  );
};
