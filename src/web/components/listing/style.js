import styled, { css, keyframes } from 'styled-components';
import { filterServices } from '@/services';
import { device } from '@/styles/break-points';

export const ListingContent = styled.div`
  display: flex;
  gap: 24px;
`;

export const ListingMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: ${props => (props.showDetail ? '100%' : '846px')};
  width: 100%;

  ${device.down.lg`
    max-width: 100%;
  `}
`;

export const ListingWrapper = styled.div`
  ${props =>
    props.hasBackground &&
    props.bgMobile &&
    css`
      background: url(${props.bgMobile}) top center no-repeat;
      background-size: contain;
      background-color: #fff2ca;
    `}

  @media (min-width: 990px) {
    ${props =>
      props.hasBackground &&
      props.bgDesktop &&
      css`
        background: url(${props.bgDesktop}) top center no-repeat;
        background-color: #fff2ca;
        background-attachment: scroll;
        background-size: 100% auto;
      `}
  }
`;

export const CharacterDecoration = styled.div`
  position: sticky;
  top: 250px;
  align-self: center;
  width: 362px;
  height: 418px;
  pointer-events: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const ListingSidebar = styled.div`
  width: 266px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    display: none;
  `}
`;

export const ListingTitleWrapper = styled.div`
  margin-bottom: 16px;
  ${device.down.lg`
    padding: 0 8px;
  `}

  h1 {
    font-size: 24px;
    font-weight: 700;
    line-height: 36px;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    color: var(--cement-darkest);

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
      white-space: unset;
    `}
  }
`;

export const getResultFilter = async (qs, setResultFilter) => {
  const res = await filterServices.getFilterValues(qs);
  if (res.success) {
    let result = res.data;
    setResultFilter(result);
  }
};

export const WrapperTooltipApply = styled.div`
  position: relative;
  .bottom {
  }
`;

export const TooltipApply = styled.div`
  background: #001018;
  padding: 4px;
  border-radius: 4px;
  padding: 6px;
  position: absolute;
  min-width: 190px;
  height: 26px;
  left: 0px;
  top: -35px;
  width: 177px;
  z-index: 1;
  line-height: 13.8px;
  text-align: center;
  ${props =>
    props.positionBottom &&
    css`
      top: 50px;
    `}
  .bottom {
    top: 0px;
    bottom: -38px;
  }

  span {
    font-family: Arial;
    font-size: 12px;
    color: #ffffff;
    font-weight: 400;
  }

  &::before {
    content: ' ';
    width: 9px;
    height: 9px;
    background-color: #001018;
    border: solid transparent;
    position: absolute;
    clip-path: polygon(50% 85%, 100% 0, 0 0);
    bottom: -9px;
    left: 18px;
    ${props =>
      props.positionBottom &&
      css`
        top: -9px;
        bottom: 0px;
        clip-path: polygon(50% 0, 100% 100%, 0 100%);
      `}
  }

  ${device.down.lg`
    display: none;
  `}
`;

export const TooltipCopy = styled.div`
  background: #ecf6fe;
  padding: 3px 5px;
  border-radius: 8px;
  position: absolute;
  left: 50%;
  bottom: 54px;
  width: fit-content;
  z-index: 1;
  transform: translateX(-50%);

  span {
    font-family: Arial;
    font-size: 13px;
    color: #000000;
    font-weight: 400;
    line-height: 150%;
    text-align: center;
    white-space: nowrap;
  }

  &::before {
    content: ' ';
    width: 9px;
    height: 9px;
    background-color: #ecf6fe;
    border: solid transparent;
    position: absolute;
    clip-path: polygon(50% 85%, 100% 0, 0 0);
    bottom: -9px;
    left: 50%;
    transform: translateX(-50%);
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

// Keyframes cho slide down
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

export const SuggestPosting = styled.div`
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
  `}
`;

export const SuggestTitle = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  > span {
    color: #212325;
    font-size: 18px;
    font-weight: 600;
    line-height: 27px;
  }

  ${device.down.lg`
    >span {
      font-size: 16px;
      line-height: 24px;
    }

    >img {
      width: 24px;
      height: 24px;
    }
  `}
`;
