import { storage } from '@/browser/storage';
import {
  Button,
  ButtonVariant,
  CheckBoxBig,
  Label
} from '@/components/common/form';
import { Constant } from '@/resources';
import styled from 'styled-components';
import Popup, { PopupType } from '../common/popup';
import { useAppContext } from '@/context';
import { numberWithDots } from '@/utils/common';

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
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const onChange = e => {
    const checked = e.target.checked;
    storage.setCache(Constant.storageKey.hiddenConfirmViewCandidate, checked);
  };

  const onClickConfirm = () => {
    onClose();
    onConfirm(0);
  };

  return (
    <Popup
      open={openConfirmView}
      onClose={onClose}
      type={PopupType.center}
      isSubModal
      width={isMobile ? '344px' : '400px'}
      body={
        <Content>
          <div className="close-button">
            <CloseIcon onClick={onClose} />
          </div>
          <h3>Bạn còn {numberWithDots(quantity)} lượt xem hồ sơ ứng viên </h3>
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
      }
    />
  );
};
