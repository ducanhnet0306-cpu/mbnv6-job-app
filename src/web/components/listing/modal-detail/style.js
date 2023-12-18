import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 500;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  opacity: 0.3;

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

export const ModalDetailWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 501;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  outline: 0;
`;

export const ModalDetailDialog = styled.div`
  position: relative;
  margin-top: 50px;
  height: calc(100% - 50px);
`;

export const ModalDetailContent = styled.div`
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  background-color: #fff;
`;

export const DetailHeader = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  box-shadow: 0px 4px 8px 0px #00000014;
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
  max-width: calc(100% - 28px);

  img.avatar {
    border-radius: 50%;
  }

  span.company-name {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: var(--gray70);
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 14px;
  right: 14px;
  background-color: var(--gray30);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;

  > img {
    width: 16px;
    height: 16px;
    margin: auto;
  }
`;

export const DetailTitle = styled.h3`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000;
`;

export const DetailSalary = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: var(--default);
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
  gap: 16px;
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

  button.default {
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
`;

export const DetailBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 16px 24px;
`;

export const DetailBodyMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const NoteService = styled.div`
  width: 100%;
  background-color: #ecedef;
  padding: 12px;

  .desktop-wrapper {
    display: flex;
    align-items: center;
    gap: 16px;

    img {
      width: 64px;
      height: 64px;

      ${device.down.lg`
        width: 40px;
        height: 40px;
      `}
    }

    > div {
      display: flex;
      flex-direction: column;
      gap: 4px;

      p.title {
        color: #000000;
        font-size: 14px;
        line-height: 21px;
        font-weight: 700;

        .service-end {
          color: #b31312;
        }
      }

      ${device.down.lg`
        p.title {
          line-height: 18px;
          font-size: 12px;
        }
      `}
    }
  }

  .sub-title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #000000;

    &.mobile-only {
      margin-top: 4px;
    }
  }

  ${device.down.md`
    border-radius: 8px;
  `}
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

  > h3 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;
  }
`;

export const ParameterList = styled.div`
  display: flex;
  flex-flow: column;
  gap: 12px;
`;

export const ParameterItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  font-size: 14px;
  line-height: 21px;

  span.label {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #808089;

    &:after {
      content: ':';
    }
  }

  span.value {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }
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

export const JobDescriptionContent = styled.div`
  overflow-wrap: break-word;
  word-break: break-word;
  text-align: justify;
  white-space: pre-line;
  font-size: 15px;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  margin-top: 8px;
  gap: 12px;
  justify-content: space-between;

  button {
    padding: 6px 8px !important;

    span {
      font-weight: 400 !important;
      white-space: pre;
    }
  }
`;

export const CreatorWrapper = styled.div`
  padding: 12px;
  display: flex;
  gap: 10px;
  flex-direction: column;

  padding-bottom: ${props => (props.isButtonFixed ? '88px' : '12px')};

  > h3 {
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
      border-radius: 2px;
    }

    > span {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
    }
  }
`;
