import React from 'react';
import Popup, { PopupType } from '../common/popup';
import { Button, ButtonVariant } from '../common/form';
import styled from 'styled-components';
import { useAppContext } from '@/context';

const Content = styled.div`
  position: relative;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding-bottom: 35px;

  .close-button {
    position: absolute;
    top: 16px;
    right: 16px;
  }

  .bold-text {
    font-weight: 700;
  }

  h3 {
    font-size: 15px;
    line-height: 23px;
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

const NotEnoughView = ({
  open,
  onClose,
  isSubModal,
  handleOpenNotEnoughView
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  return (
    <Popup
      open={open}
      onClose={onClose}
      scrollBody={false}
      type={PopupType.center}
      isSubModal={isSubModal}
      width={isMobile ? '344px' : '500px'}
      headerConfig={{ title: 'Không đủ lượt xem', hasClose: true }}
      body={
        <Content>
          <img alt="Confirm view candidate" src="/images/not-enough-view.png" />

          <TitleViewTotal>
            <h3>Tài khoản của bạn hiện không có lượt xem nào</h3>

            <ButtonOpenInfoWrapper>
              <h3>
                Bạn có thể mua thêm lượt xem để mở khóa thông tin liên hệ hồ sơ
                này
              </h3>

              <Button
                variant={ButtonVariant.solidBlue}
                onClick={handleOpenNotEnoughView}
                style={{ width: '252px' }}
              >
                Mua lượt xem hồ sơ
              </Button>
            </ButtonOpenInfoWrapper>
          </TitleViewTotal>
        </Content>
      }
    />
  );
};

export default NotEnoughView;
