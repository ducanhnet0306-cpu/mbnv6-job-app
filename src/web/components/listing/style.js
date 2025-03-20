import { filterServices } from '@/services';
import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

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
    bottom: -12px;
    left: 18px;
    ${props =>
      props.positionBottom &&
      css`
        top: -11px;
        bottom: 0px;
        clip-path: polygon(50% 0, 100% 100%, 0 100%);
      `}
  }
`;

export const TooltipPhone = styled.div`
  background: #001018;
  padding: 4px;
  border-radius: 4px;
  padding: 10px 12px;
  position: absolute;
  min-width: 251px;
  height: 40px;
  left: 50%;
  top: 52px;
  width: 177px;
  z-index: 1;
  transform: translate(-50%, 0);
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  ${props =>
    props.positionBottom &&
    css`
      top: 50px;
    `}
  .bottom {
    top: 0px;
    bottom: -38px;
  }

  img {
    cursor: pointer;
  }

  span {
    font-size: 16px;
    color: #ffffff;
    line-height: 20px;
  }

  &::before {
    content: ' ';
    width: 9px;
    height: 9px;
    background-color: #001018;
    border: solid transparent;
    position: absolute;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
    top: -10px;
    left: 50%;
    transform: translate(-50%, 0);
    ${props =>
      props.positionBottom &&
      css`
        top: -11px;
        bottom: 0px;
        clip-path: polygon(50% 0, 100% 100%, 0 100%);
      `}
  }

  ${device.down.md`
    display: none;
  `}
`;
