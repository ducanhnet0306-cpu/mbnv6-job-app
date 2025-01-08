import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';
import { ContentUnlink, PopupWrapper } from './style';

const Content = styled.div`
  padding: 12px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  .description {
    font-size: 14px;
    line-height: 21px;
    font-weight: 400;
    padding: 0 60px;
    text-align: center;
  }

  ${props =>
    props.popupUnlinkOrg &&
    css`
      padding: 16px;
    `}
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  > button {
    width: auto;
    &.back-button {
      color: #38383d;
    }
    ${props =>
      props.popupUnlinkOrg &&
      css`
        width: 248px;
        ${device.down.lg`
          width: 100%;
       `};
      `}
    &.btn-confirm {
      ${device.down.lg`
         width: 100%;
      `};
    }
  }
`;

const ConfirmPopup = ({
  onClose,
  onConfirmExit,
  onConfirm,
  title,
  titleConfirm,
  titleUnConfirm,
  popupUnlinkOrg = false
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const body = (
    <Content popupUnlinkOrg={popupUnlinkOrg}>
      {popupUnlinkOrg ? (
        <ContentUnlink>
          <p>
            Bạn chắc chắn muốn <b>huỷ liên kết với doanh nghiệp?</b>{' '}
          </p>
          <p>
            Thông tin doanh nghiệp và cấp tài khoản sẽ bị huỷ. Bạn có thể tạo và
            xác minh doanh nghiệp khác.
          </p>
        </ContentUnlink>
      ) : (
        <span className="description">
          Bạn có muốn lưu lại thông tin đã tạo để có thể tiếp tục hoàn thiện ở
          lần sau?
        </span>
      )}
      <ButtonWrapper popupUnlinkOrg={popupUnlinkOrg}>
        <Button
          onClick={onConfirm}
          variant={ButtonVariant.solidDarker}
          className="btn-confirm"
        >
          {titleConfirm}
        </Button>
        <Button
          onClick={onConfirmExit}
          variant={ButtonVariant.ghostBlueColor}
          className="back-button"
        >
          {titleUnConfirm}
        </Button>
      </ButtonWrapper>
    </Content>
  );

  return (
    <PopupWrapper>
      <Popup
        open
        scrollBody
        width={'480px'}
        onClose={onClose}
        type={PopupType.center}
        pinMarginTop="94px"
        closeWhenClickOutside={false}
        zIndex={1400} // Đè lên các popup khác.
        headerConfig={{ title: title }}
        body={body}
      />
    </PopupWrapper>
  );
};

export default ConfirmPopup;
