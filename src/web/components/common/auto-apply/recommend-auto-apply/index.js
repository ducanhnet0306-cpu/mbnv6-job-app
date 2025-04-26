import { Constant } from '@/resources';
import { bodyOverflow } from '@/utils/common';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

const RecommendAutoApplyWrapper = styled.div`
  position: absolute;
  top: ${props => props.top};
  bottom: ${props => props.bottom};
  left: ${props => props.left};
  right: ${props => props.right};
  background-color: #ffffff;
  padding: 12px 16px;
  border-radius: 8px;
  z-index: 102;
  width: 328px;
  height: 151px;
`;

const BackDropBg = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 101;
  background-color: #000;
  display: block;

  opacity: 0.3;
`;

const RecommendAutoApplyContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;

  > img {
    position: absolute;
    top: -26px;
    right: 0px;
  }
`;

const Title = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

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
`;

const ContentItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 4px;

  > span {
    font-size: 13px;
    line-height: 150%;
    color: #000000;
  }
`;

const RecommendAutoApply = ({
  top,
  right,
  bottom,
  left,
  active,
  setActive
}) => {
  const [hasSession, setHasSession] = useState(false);
  useEffect(() => {
    bodyOverflow(active);

    return () => bodyOverflow(false);
  }, []);

  useEffect(() => {
    checkAutoApply();
  }, []);

  const checkAutoApply = () => {
    const info = sessionStorage.getItem(Constant.storageKey.hidden_auto_apply);
    if (!info) {
      setHasSession(true);
    }
  };

  const onBackDrop = async () => {
    sessionStorage.setItem(Constant.storageKey.hidden_auto_apply, true);
    setActive(false);
  };

  return (
    <>
      {hasSession ? (
        <>
          {' '}
          <BackDropBg onClick={onBackDrop} />
          <RecommendAutoApplyWrapper
            top={top}
            right={right}
            bottom={bottom}
            left={left}
          >
            <RecommendAutoApplyContainer>
              <img
                src="/icons/rectangle-tooltip.svg"
                alt=""
                width={24}
                height={16}
              />

              <Title>
                <Badge>Mới</Badge>
                <span>Kích hoạt ngay ứng tuyển tự động!</span>
              </Title>

              <Content>
                <ContentItem>
                  <img
                    src="/icons/20/check-yellow.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <span>
                    Rảnh tay mà vẫn có việc, tự động ứng tuyển công việc phù hợp
                  </span>
                </ContentItem>
                <ContentItem>
                  <img
                    src="/icons/20/check-yellow.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <span>Tìm được việc mới chỉ trong 3 ngày</span>
                </ContentItem>
                <ContentItem>
                  <img
                    src="/icons/20/check-yellow.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <span>Hoàn toàn miễn phí</span>
                </ContentItem>
              </Content>
            </RecommendAutoApplyContainer>
          </RecommendAutoApplyWrapper>
        </>
      ) : null}
    </>
  );
};

export default RecommendAutoApply;
