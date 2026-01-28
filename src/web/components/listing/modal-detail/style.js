import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const DetailHeader = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  box-shadow: 0px 4px 8px 0px #00000014;

  position: relative;
  top: -24px; // x-close button height (sticky).
`;

export const DetailOverview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const DetailCompany = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  max-width: calc(100%);

  img.avatar {
    border: solid 1px #ecedef;
    border-radius: 50%;
  }

  span.company-name {
    font-family: system-ui;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    color: #212325;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
  }
  &.level3 {
    justify-content: flex-start;
    span.company-name {
      width: auto;
    }
  }
`;

export const BodyWrapper = styled.div`
  padding-bottom: ${props => (props.isButtonFixed ? '88px' : '12px')};
`;

export const CloseButton = styled.button`
  position: sticky;
  top: 8px;
  left: 92%;
  background-color: var(--gray30);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  z-index: 100;

  > img {
    width: 16px;
    height: 16px;
    margin: auto;
  }
`;

export const DetailTitle = styled.h2`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #000;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  width: calc(100% - 28px);
  overflow-wrap: break-word;
`;

export const DetailSalary = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #bf1d28;
`;

export const Loading = styled.div`
  display: flex;
  width: 100%;
  height: calc(100vh - 20px);
  background-color: #fff;
  position: relative;

  > * {
    margin: auto;
  }
`;

export const TimeAndLocation = styled.div`
  display: flex;
  gap: 8px 16px;
  flex-wrap: wrap;
  flex-direction: column;
  .item {
    display: flex;
    gap: 2px;
    align-items: center;

    span {
      font-size: 13px;
      font-weight: 400;
      line-height: 20px;
      color: var(--gray70);
    }
  }
`;

export const Buttons = styled.div`
  position: static;
  display: flex;
  gap: 6px;
  margin-top: 16px;

  ${props =>
    props.isFixed &&
    css`
      position: fixed;
      bottom: 0;
      left: 0;
      padding: 8px 12px 28px;
      box-shadow: 0px 1px 4px 0px #00000033;
      margin: 0;
      background-color: #fff;
      width: 100%;
      z-index: 100;
    `}

  .default {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: var(--gray30);
    display: flex;

    > img {
      margin: auto;
      width: 24px;
      height: 24px;
    }
  }

  ${props => props.isJobDelete && `gap: 16px;`}
`;

export const DetailBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 16px 24px;

  ${device.down.lg`
    &.suggest{
     padding: 0 16px 0 16px;
    }
  `}
`;

export const DetailBodyMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

export const DetailBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  > h3,
  h4 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;
  }
  .phone-wrapper {
    position: relative;
    display: inline-block;
    cursor: pointer;
    height: 22px;
    color: var(--rug-default);
    span:first-child {
      font-weight: 700;
    }
    .phone-hidden {
      display: flex;
      span:last-child {
        font-weight: 400;
      }
    }

    .show-phone {
      height: 22px;
      color: var(--rug-default);
      border: 1px solid var(--rug-default);
      border-radius: 8px;
      font-size: 12px;
      line-height: 22px;
      padding: 0 8px;
      margin-left: 4px;
      &:hover {
        background-color: var(--cement-lightest);
      }
    }
  }

  .tool-tips {
    display: none;
    position: absolute;
    top: -40px;
    left: 0;
    padding: 5px 10px;
    font-size: 14px;
    color: var(--cement-darker);
    background-color: var(--lightest);
    border-radius: 8px;
    white-space: nowrap;
    opacity: 0;
    cursor: unset;
    &.show {
      display: block;
      animation: fadeout 5s ease-in-out 1 forwards;
    }
  }

  .phone-contact {
    display: flex;
    align-items: center;
    height: 32px;
    margin: 10px 0;
    .phone-wrapper {
      padding-left: 10px;
      color: var(--rug-default);
      height: unset;
    }
    span:first-child {
      font-weight: 700;
      font-size: 15px;
    }
    .phone-hidden {
      align-items: center;
      span:last-child {
        font-weight: 400;
      }
    }
    .show-phone {
      height: 32px;
      display: flex;
      align-items: center;
      padding: 0 16px;
      font-size: 14px;
      border-radius: 8px;
    }
  }
`;

export const ParameterList = styled.div`
  display: flex;
  flex-flow: column;
  gap: 24px;
`;

export const ParameterItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  font-size: 14px;
  line-height: 21px;
  color: #000;

  .label {
    white-space: nowrap;
    &::after {
      content: ':';
    }
  }

  .value {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .link {
    color: var(--default);
  }
`;

export const ParameterIcon = styled.span`
  width: 24px;
  height: 24px;
  scale: 0.8333;
  background: url('/images/category-desktop.png') center no-repeat;
  background-position: ${props =>
    `-${props.position?.x}px -${props.position?.y}px`};

  ${device.down.lg`
    background-image: url('/images/category-mobile.png');
  `};
`;

export const JobDescription = styled.div`
  overflow-wrap: break-word;
  word-break: break-word;
  text-align: justify;
  white-space: pre-line;
  font-size: 15px;

  h5.title {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    margin-bottom: 8px;
  }

  .phone-wrapper {
    position: relative;
    display: inline-block;
    cursor: pointer;
    height: 22px;
    color: var(--rug-default);
    span:first-child {
      font-weight: 700;
    }
    .phone-hidden {
      display: flex;
      span:last-child {
        font-weight: 400;
      }
    }

    .show-phone {
      height: 22px;
      color: var(--rug-default);
      border: 1px solid var(--rug-default);
      border-radius: 8px;
      font-size: 12px;
      line-height: 22px;
      padding: 0 8px;
      margin-left: 4px;
      &:hover {
        background-color: var(--cement-lightest);
      }
    }
  }

  .tool-tips {
    display: none;
    position: absolute;
    top: -40px;
    left: 0;
    padding: 5px 10px;
    font-size: 14px;
    color: var(--cement-darker);
    background-color: var(--lightest);
    border-radius: 8px;
    white-space: nowrap;
    opacity: 0;
    cursor: unset;
    &.show {
      display: block;
      animation: fadeout 5s ease-in-out 1 forwards;
    }
  }

  .phone-contact {
    display: flex;
    align-items: center;
    height: 32px;
    margin: 10px 0;
    .phone-wrapper {
      padding-left: 10px;
      color: var(--rug-default);
      height: unset;
    }
    span:first-child {
      font-weight: 700;
      font-size: 15px;
    }
    .phone-hidden {
      align-items: center;
      span:last-child {
        font-weight: 400;
      }
    }
    .show-phone {
      height: 32px;
      display: flex;
      align-items: center;
      padding: 0 16px;
      font-size: 14px;
      border-radius: 8px;
    }
  }
`;

export const CreatorWrapper = styled.div`
  padding: 12px;
  display: flex;
  gap: 10px;
  flex-direction: column;

  > h4 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }

  .info {
    display: flex;
    gap: 16px;
    align-items: center;

    > img {
      width: 64px;
      height: 64px;
      border: solid 1px #ecedef;
      border-radius: 50%;
    }

    > span {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
    }
  }
`;

export const WarningContainer = styled.div`
  margin: 16px 10px;
`;

export const ContentBoxPartner = styled.div`
  .box-partner {
    ${device.down.md`
     margin: 12px;
    `}
  }
`;

export const MoreOptions = styled.div`
  position: absolute;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  box-shadow: 0px 2px 6px 2px #00000026;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  width: max-content;
  z-index: 1;
  ${props =>
    props.scrollOver
      ? css`
          bottom: 48px;
          right: 0px;
        `
      : css`
          right: 0px;
          top: 48px;
        `}
`;

export const Option = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 16px;

  span {
    font-size: 14px;
    line-height: 150%;
    color: #000000;
  }

  ${device.up.lg`
    &:hover {
      background-color: #effff4;
    }
  `}
`;

export const BlockTime = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 24px 0;
  border-top: 1px solid #ecedef;
  border-bottom: 1px solid #ecedef;
  gap: 16px;
  > div {
    display: flex;
    flex-direction: row;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    gap: 4px;

    .label {
      color: #717171;
      &::after {
        content: ':';
      }
    }
    .value {
      color: #000;
    }
  }
`;
