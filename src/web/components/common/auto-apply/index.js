import React from 'react';
import Popup, { PopupType } from '../popup';
import styled from 'styled-components';

const BodyWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  height: 100%;
  overflow: hidden;
  padding: 24px 20px 0 20px;

  .background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
  }

  .close {
    position: absolute;
    top: 8px;
    right: 8px;
    cursor: pointer;
    z-index: 5;
    background-color: #ecedef;
    border-radius: 50%;
    padding: 2px;
  }
`;

const Title = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  z-index: 5;

  > span {
    font-weight: 600;
    font-size: 14px;
    line-height: 150%;
    color: #000000;
  }
`;

const Badge = styled.div`
  background-color: #bf1d28;
  border-radius: 4px;
  padding: 2px 8px;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  color: #ffffff;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 5;
`;

const ContentItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 4px;

  > span {
    font-size: 14px;
    line-height: 150%;
    color: #000000;
  }
`;

const AutoApply = ({ onClose }) => {
  return (
    <Popup
      open
      width="380px"
      height="318px"
      type={PopupType.center}
      closeWhenClickOutside={true}
      body={
        <BodyWrapper>
          <img src="/images/auto-apply/bg.png" alt="" className="background" />
          <img
            src="/icons/24/x-button.svg"
            alt=""
            className="close"
            width={24}
            height={24}
            onClick={onClose}
          />

          <Title>
            <Badge>Mới</Badge>
            <span>Kích hoạt ngay ứng tuyển tự động!</span>
          </Title>

          <Content>
            <ContentItem>
              <img src="/icons/20/check-yellow.svg" width={20} height={20} />
              <span>
                Rảnh tay mà vẫn có việc, tự động ứng tuyển công việc phù hợp
              </span>
            </ContentItem>
            <ContentItem>
              <img src="/icons/20/check-yellow.svg" width={20} height={20} />
              <span>Tìm được việc mới chỉ trong 3 ngày</span>
            </ContentItem>
            <ContentItem>
              <img src="/icons/20/check-yellow.svg" width={20} height={20} />
              <span>Hoàn toàn miễn phí</span>
            </ContentItem>
          </Content>
        </BodyWrapper>
      }
    />
  );
};

export default AutoApply;
