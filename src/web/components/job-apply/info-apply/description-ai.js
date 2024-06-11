import React from 'react';
import styled from 'styled-components';

const WrapperDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  height: auto;
  align-items: flex-start;
  width: 100%;
  position: relative;
  > span {
    color: #b1b3b5;
    font-size: 12px;
    font-weight: 400;
    position: relative;
    left: 50px;
  }
`;

const ContentDescription = styled.div`
  color: #000000;
  display: grid;
  grid-template-columns: 40px auto;

  .logo {
    height: 40px;
    width: 40px;
    background-image: url('/images/ai-apply-info.png');
    background-repeat: no-repeat;
  }
  .description {
    display: grid;
    grid-template-columns: 10px auto;
    position: relative;
    .left {
      height: 10px;
      position: relative;
      background-image: url('/icons/ai-left-description.svg');
      background-repeat: no-repeat;
      bottom: -13px;
    }
    p {
      font-size: 12px;
      font-weight: 400;
      background-color: #c5e6f0;
      border-radius: 8px;
      padding: 8px 12px;
    }
  }
`;

const DescriptionAI = ({ description }) => {
  return (
    <WrapperDescription>
      <span>Trợ lý AI</span>
      <ContentDescription>
        <span className="logo"></span>
        <div className="description">
          <span className="left"></span>
          <p>{description}</p>
        </div>
      </ContentDescription>
    </WrapperDescription>
  );
};

export { DescriptionAI };
