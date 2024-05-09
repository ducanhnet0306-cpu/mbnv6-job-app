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
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;

  .close-button {
    position: absolute;
    top: 16px;
    right: 16px;
  }

  .bold-text {
    font-weight: 700;
  }

  h3 {
    font-size: 14px;
    line-height: 21px;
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
  padding-bottom: 35px;

  label {
    font-size: 14px;
    font-weight: 400;
  }
`;

const TitleViewTotal = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ButtonOpenInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  justify-content: center;
  align-items: center;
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
      width={isMobile ? '344px' : '500px'}
      headerConfig={{ title: 'Mở khóa liên hệ', hasClose: true }}
      body={
        <Content>
          <img
            alt="Confirm view candidate"
            src="/images/paid-invoice-success.png"
          />

          <TitleViewTotal>
            <h3>
              Bạn đang có{' '}
              <span className="bold-text">
                {numberWithDots(quantity)} lượt xem hồ sơ
              </span>
            </h3>

            <ButtonOpenInfoWrapper>
              <h3>Bạn có muốn dùng 1 lượt xem để mở khoá liên hệ hồ sơ này?</h3>

              <Button
                variant={ButtonVariant.solidBlue}
                onClick={onClickConfirm}
                style={{ width: '252px' }}
              >
                Mở khóa liên hệ
              </Button>
            </ButtonOpenInfoWrapper>
          </TitleViewTotal>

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
