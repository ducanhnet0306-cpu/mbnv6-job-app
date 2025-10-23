import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import Link from 'next/link';
import { useRouter } from 'next/router';

import React from 'react';
import { Resources } from 'resources';
import styled from 'styled-components';

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: center;
  padding: 16px 24px 24px 24px;
  ${device.down.lg`
    padding: 16px 32px 24px 32px;
  `}
`;

const Description = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 15px;
  font-weight: 400;
  line-height: 22.5px;
  color: #212325;
  text-align: center;
  a {
    color: #084ab9;
  }
`;

const WrapperButton = styled.div`
  width: 100%;
  padding: 0px 16px;
  ${device.down.lg`

  `}
`;
const ModalWarningJob = props => {
  const { visible, onCancel } = props;
  const router = useRouter();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const body = (
    <Content>
      <img src={`/images/manage-waring-job-type.png`} alt="" />
      <Description>
        <div>
          Từ ngày 21/08/2025, huỷ bỏ một số danh mục thuộc việc làm và bất động
          sản (
          <Link href={Resources.mbnPages.wikiUpdateJobType}>Xem chi tiết</Link>
          ).
        </div>
        <div>
          Bạn không thể gia hạn hoặc sửa nội dung cho tin đăng này. Vui lòng
          đăng tin mới
        </div>
      </Description>
    </Content>
  );

  return (
    <Popup
      open={visible}
      scrollBody={false}
      onClose={onCancel}
      width="400px"
      height="476px"
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      headerConfig={{ title: 'Thông báo' }}
      body={body}
      footer={
        <WrapperButton onClick={() => router.push(Resources.pages.postingFlow)}>
          <Button variant={ButtonVariant.solidDarker}>Đăng tin mới</Button>
        </WrapperButton>
      }
      footerStyle={{ 'border-top': 'none' }}
    />
  );
};

export default ModalWarningJob;
