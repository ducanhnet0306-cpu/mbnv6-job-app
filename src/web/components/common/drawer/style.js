import styled from 'styled-components';

export const DrawerBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9998;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  display: none;

  &.open {
    display: block;
    opacity: 0.3;
  }

  animation: fadeIn 1s;

  @keyframes fadeIn {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 0.3;
    }
  }
`;

export const DrawerContainer = styled.div`
  width: calc(100% - 60px);
  max-width: 500px;
  height: 100%;
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9999;
  display: none;
  overflow-x: hidden;
  overflow-y: auto;
  outline: 0;
  background-color: #fff;
  transform: none;

  &.open {
    display: block;
    animation: show 0.5s;
  }

  &.closed.animating {
    display: block;
    animation: closing 0.5s;
  }

  &.closed:not(.animating) {
    display: none;
  }

  @keyframes show {
    from {
      right: -83%;
    }
    to {
      right: 0;
    }
  }

  @keyframes closing {
    from {
      right: 0;
    }
    to {
      right: -83%;
    }
  }
`;

export const DrawerHeader = styled.div`
  height: 50px;
  padding: 13px 16px;

  button.close {
    width: 20px;
    height: 20px;
    background: url('/icons/x-button.svg') center no-repeat;
  }
`;
