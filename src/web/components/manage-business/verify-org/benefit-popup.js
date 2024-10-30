import React from 'react';

import { useAppContext } from '@/context';
import styled from 'styled-components';
import Image from 'next/image';
import Popup, { PopupType } from '@/components/common/popup';
import { Button, ButtonVariant } from '@/components/common/form';

const BenefitWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 16px 0 16px;
  align-items: center;
`;

const BenefitImage = styled.div`
  position: relative;
  width: 200px;
  height: 200px;
`;

const BenefitContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .content {
    font-size: 14px;
    line-height: 21px;
    color: #000000;
  }
`;

const BenefitContentItem = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  .value {
    p {
      font-size: 14px;
      line-height: 21px;
    }
  }
`;

const PopupWrapper = styled.div`
  .modal-content {
    margin: 0 12px;
  }
`;

const BenefitPopup = ({ onClose }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const body = (
    <BenefitWrapper>
      <BenefitImage>
        <Image
          src="/images/benefit.png"
          layout="fill"
          alt="benefit image"
          priority
        />
      </BenefitImage>
      <BenefitContentWrapper>
        <span className="content">
          Bằng cách xác minh thuộc doanh nghiệp/ hộ kinh doanh, bạn sẽ nhận thêm
          các quyền lợi sau:
        </span>

        <BenefitContentItem>
          <Image
            src="/icons/tick-bg-green.svg"
            width={24}
            height={24}
            alt="tick"
          />
          <span className="value">
            <p>
              Hiển thị tin đăng dưới dạng <b>doanh nghiệp/ hộ kinh doanh</b>
            </p>
          </span>
        </BenefitContentItem>
        <BenefitContentItem>
          <Image
            src="/icons/tick-bg-green.svg"
            width={24}
            height={24}
            alt="tick"
          />
          <span className="value">
            <p>
              Tặng tới <b>30 lượt mua hồ sơ</b> ứng viên từ kho hồ sơ sẵn có
            </p>
          </span>
        </BenefitContentItem>
        <BenefitContentItem>
          <Image
            src="/icons/tick-bg-green.svg"
            width={24}
            height={24}
            alt="tick"
          />
          <span className="value">
            <p>
              <b>Trang thông tin doanh nghiệp</b> chuyên nghiệp
            </p>
          </span>
        </BenefitContentItem>
        <BenefitContentItem>
          <Image
            src="/icons/tick-bg-green.svg"
            width={24}
            height={24}
            alt="tick"
          />
          <span className="value">
            <p>
              Hiển thị <b>Logo công ty</b> tại trang chủ
            </p>
          </span>
        </BenefitContentItem>
      </BenefitContentWrapper>
    </BenefitWrapper>
  );

  const footer = (
    <Button
      variant={ButtonVariant.solidDarker}
      onClick={onClose}
      style={{ width: '220px', margin: '0 auto' }}
    >
      Đã hiểu
    </Button>
  );

  return (
    <PopupWrapper>
      <Popup
        open
        onClose={onClose}
        width="480px"
        height={!isMobile ? '540px' : null}
        type={PopupType.center}
        closeWhenClickOutside
        headerConfig={{ title: 'Quyền lợi xác minh tài khoản' }}
        body={body}
        footerStyle={{
          borderTop: 'none',
          padding: '0',
          margin: '12px 16px 24px 16px'
        }}
        footer={footer}
      />
    </PopupWrapper>
  );
};

export default BenefitPopup;
