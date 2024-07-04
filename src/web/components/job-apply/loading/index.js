import React from 'react';
import styled, { keyframes } from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  gap: 4px;
  > span {
    font-size: 18px;
    font-weight: 400;
  }
  .logo {
    position: relative;
    top: 3px;

    z-index: 1;
  }
`;

const ContentLoading = styled.span`
  width: 60px;
  position: relative;
  height: 24px;
  background-size: contain;
  top: 6px;
  left: -10px;
  background-image: url('/images/ai-loading.gif');
`;
const LoadingApplyAI = () => {
  return (
    <Container>
      <img alt="" src="/images/ai-apply-loading.svg" className="logo" />
      <ContentLoading />
      <span>Trợ lý đang tạo nội dung</span>
    </Container>
  );
};

export default LoadingApplyAI;
