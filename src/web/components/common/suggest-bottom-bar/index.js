import { device } from '@/styles/break-points';
import styled, { css, keyframes } from 'styled-components';

// Keyframes
const slideDown = keyframes`
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const slideUp = keyframes`
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const SuggestPosting = styled.div`
  position: fixed;
  bottom: 0;
  box-shadow: 0px -1px 5px 0px #0000001a;
  background: #ffffff;
  width: calc(100% - var(--missing-scrollbar-width, 0px));
  z-index: 90;
  display: flex;
  justify-content: space-around;
  gap: 16px;
  align-items: center;
  padding: 16px;
  animation-duration: 0.5s;
  animation-timing-function: ease-out;
  animation-fill-mode: both;
  user-select: none;

  > div {
    font-size: 16px;
    line-height: 24px;
    color: #212325;
  }

  > a,
  > span {
    font-weight: 600;
    font-size: 15px;
    line-height: 150%;
    color: #084ab9;
    background-color: #ffffff;
    border: 1px solid #084ab9;
    padding: 8px 16px;
    width: fit-content;
    border-radius: 8px;
    cursor: pointer;
  }

  > button {
    position: absolute;
    bottom: 40px;
    right: 6px;
  }

  > img {
    cursor: pointer;
    position: absolute;
    top: 6px;
    right: 6px;
  }

  ${props => {
    if (props.slideUp && !props.isExiting) {
      return css`
        animation-name: ${slideUp};
      `;
    } else if (!props.slideUp && !props.isExiting) {
      return css`
        animation-name: ${slideDown};
      `;
    }
  }}

  ${device.down.md`
    flex-direction: column;
    align-items: flex-start;
    width: 100vw;

    >div {
      font-size: 12px;
    }

    >a, >span {
      width: 100%;
      text-align: center;
    }

    >button {
      bottom: 82px;
    }

    > img {
        top: 16px;
        right: 16px;
    }
  `}
`;

const SuggestBottomBar = ({ content, contentAction, handleClose, isOpen }) => {
  const renderContent = () => {
    if (content) {
      return content();
    } else {
      return <div></div>;
    }
  };

  const renderAction = () => {
    if (contentAction) {
      return contentAction();
    } else {
      return <div></div>;
    }
  };
  return (
    <SuggestPosting slideUp={isOpen}>
      {renderContent()}
      {renderAction()}
      <img
        src="/icons/24/x-button.svg"
        alt=""
        width={24}
        height={24}
        onClick={handleClose}
      />
    </SuggestPosting>
  );
};

export default SuggestBottomBar;
