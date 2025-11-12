import { useEffect } from 'react';
import styled from 'styled-components';

const PageLoadingWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #0000004f;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ModalLoadingWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 280;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LoaderIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  .lds-spinner {
    color: official;
    display: inline-block;
    position: relative;
    width: 32px;
    height: 32px;
    left: -63%;
    top: -35px;
  }
  .lds-spinner div {
    transform-origin: 40px 40px;
    animation: lds-spinner 1.2s linear infinite;
  }
  .lds-spinner div:after {
    content: ' ';
    display: block;
    position: absolute;
    top: 20px;
    left: 38px;
    width: 4px;
    height: 11px;
    border-radius: 40%;
    background: var(--default);
  }
  .lds-spinner div:nth-child(1) {
    transform: rotate(0deg);
    animation-delay: -1.1s;
  }
  .lds-spinner div:nth-child(2) {
    transform: rotate(30deg);
    animation-delay: -1s;
  }
  .lds-spinner div:nth-child(3) {
    transform: rotate(60deg);
    animation-delay: -0.9s;
  }
  .lds-spinner div:nth-child(4) {
    transform: rotate(90deg);
    animation-delay: -0.8s;
  }
  .lds-spinner div:nth-child(5) {
    transform: rotate(120deg);
    animation-delay: -0.7s;
  }
  .lds-spinner div:nth-child(6) {
    transform: rotate(150deg);
    animation-delay: -0.6s;
  }
  .lds-spinner div:nth-child(7) {
    transform: rotate(180deg);
    animation-delay: -0.5s;
  }
  .lds-spinner div:nth-child(8) {
    transform: rotate(210deg);
    animation-delay: -0.4s;
  }
  .lds-spinner div:nth-child(9) {
    transform: rotate(240deg);
    animation-delay: -0.3s;
  }
  .lds-spinner div:nth-child(10) {
    transform: rotate(270deg);
    animation-delay: -0.2s;
  }
  .lds-spinner div:nth-child(11) {
    transform: rotate(300deg);
    animation-delay: -0.1s;
  }
  .lds-spinner div:nth-child(12) {
    transform: rotate(330deg);
    animation-delay: 0s;
  }
  @keyframes lds-spinner {
    0% {
      opacity: 1;
    }
    100% {
      opacity: 0;
    }
  }
`;
export const PageLoader = () => {
  return (
    <PageLoadingWrapper>
      <div className="block-spinner"></div>
    </PageLoadingWrapper>
  );
};

export const SpinnerLoading = ({ onContinue = () => {}, itemsLoad = 16 }) => {
  useEffect(() => {
    setTimeout(() => {
      if (onContinue) {
        onContinue();
      }
    }, 2000);
  }, []);

  return (
    <LoaderIconWrapper>
      <div className="lds-spinner">
        {[...Array(itemsLoad)].map((_, index) => (
          <div key={index}></div>
        ))}
      </div>
    </LoaderIconWrapper>
  );
};

export const ModalLoader = () => {
  return (
    <ModalLoadingWrapper>
      <div className="block-spinner"></div>
    </ModalLoadingWrapper>
  );
};
