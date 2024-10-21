import React from 'react';
import { useAppContext } from '@/context';
import styled from 'styled-components';
import Image from 'next/image';
import { device } from '@/styles/break-points';
import Popup, { PopupType } from '@/components/common/popup';

const PopupWrapper = styled.div`
  .modal-content {
    margin: 0 12px;
  }
`;

const VerifySuccessWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
  justify-content: center;
  padding: 16px 16px 24px 16px;
`;

const VerifySuccessImage = styled.div`
  position: relative;
  width: 200px;
  height: 200px;

  ${device.down.md`
    width: 120px;
    height: 120px;
  `}
`;

const VerifySuccessContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;

  .content {
    font-size: 14px;
    line-height: 21px;
    text-align: center;
  }
`;

const VerifySuccessPopup = ({ onClose }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const body = (
    <VerifySuccessWrapper>
      <VerifySuccessImage>
        <Image src="/images/verify-success.png" layout="fill" alt="" />
      </VerifySuccessImage>

      <VerifySuccessContentWrapper>
        <span className="content">Đã gửi yêu cầu xác minh thành công</span>
        <span className="content">
          Bạn cần xác thực email qua liên kết được gửi đến và đợi xét duyệt
        </span>
      </VerifySuccessContentWrapper>
    </VerifySuccessWrapper>
  );

  return (
    <PopupWrapper>
      <Popup
        open
        scrollBody={false}
        onClose={onClose}
        width="480px"
        type={PopupType.center}
        closeWhenClickOutside
        headerConfig={{ title: 'Xác minh doanh nghiệp' }}
        body={body}
      />
    </PopupWrapper>
  );
};

export default VerifySuccessPopup;
