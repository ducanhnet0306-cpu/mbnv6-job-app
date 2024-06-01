import React from 'react';
import styled, { keyframes } from 'styled-components';

const scaleAnimation = keyframes`
  0%, 49.9% {
    transform: scale(1);
  }
  50%, 100% {
    transform: scale(-1);
  }
`;

const shadowAnimation = keyframes`
  100% {
    box-shadow: 52px 0;
  }
`;

const rotateAnimation = keyframes`
  100% {
    transform: translateX(13px) rotate(-180deg) translateX(13px);
  }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;

  span {
    font-size: 18px;
  }
`;

const LoadingApplyAI = () => {
  return (
    <Container>
      <img alt="" src="/icons/ai-apply-loading.svg" width={200} height={200} />
      {/* <img alt="" src="" width={154} height={60} /> */}
      <span>MBN-AI đang tạo nội dung</span>
    </Container>
  );
};

export default LoadingApplyAI;
