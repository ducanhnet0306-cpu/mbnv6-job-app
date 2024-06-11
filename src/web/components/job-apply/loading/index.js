import React from 'react';
import styled, { keyframes } from 'styled-components';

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
  .logo {
    position: relative;
    top: 25px;
    left: 18px;
    z-index: 1;
  }
`;

const ContentLoading = styled.span`
  width: 154px;
  position: relative;
  height: 84px;
  background-size: cover;
  left: -5px;
  background-image: url('/images/ai-loading-dots.gif');
`;
const LoadingApplyAI = () => {
  return (
    <Container>
      <img alt="" src="/images/ai-apply-loading.png" className="logo" />
      <ContentLoading />
      <span>MBN-AI đang tạo nội dung</span>
    </Container>
  );
};

export default LoadingApplyAI;
