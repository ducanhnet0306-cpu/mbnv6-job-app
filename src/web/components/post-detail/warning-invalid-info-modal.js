import Popup, { PopupType } from '@/components/common/popup';
import styled from 'styled-components';
import { Button } from '../common/form';

import { Resources } from '@/resources';
import { useRouter } from 'next/navigation';

const Buttons = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
`;

const Content = styled.div`
  padding: 48px 16px 24px;
  position: relative;

  button.close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 24px;
    height: 24px;
    background: url('/icons/x-button.svg') no-repeat center;
  }

  .container {
    padding: 0 16px;
    text-align: center;
  }

  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }
`;

const WarningInvalidInfoModal = ({ onClose }) => {
  const router = useRouter();

  const onEditProfile = () => {
    router.push(Resources.pages.jobseeker + '#open_edit=1');
  };

  return (
    <Popup
      open
      onClose={onClose}
      type={PopupType.center}
      closeWhenClickOutside={false}
      width="344px"
      footer={
        <Buttons>
          <Button variant={'outline'} onClick={onClose}>
            Thoát
          </Button>
          <Button variant={'solidBlue'} onClick={onEditProfile}>
            Sửa hồ sơ
          </Button>
        </Buttons>
      }
      body={
        <Content>
          <div className="w-full">
            <button type="button" className="close-btn" onClick={onClose} />
            <div className="w-full flex items-center justify-center">
              <img alt="" src="/images/edit-profile.png" />
            </div>
            <p>
              Hồ sơ của bạn đã vi phạm chính sách, sửa hồ sơ để tiếp tục ứng
              tuyển.
            </p>
          </div>
        </Content>
      }
    />
  );
};

export default WarningInvalidInfoModal;
