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
  max-width: calc(100% - 28px);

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
  }
`;

export const BodyWrapper = styled.div`
  padding-bottom: ${props => (props.isButtonFixed ? '88px' : '12px')};
`;

export const CloseButton = styled.button`
  position: sticky;
  top: 14px;
  left: 90%;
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

  > h3,
  h4 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;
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

export const OrganizationWrapper = styled.div`
  border-radius: 8px;
  background-color: #ffffff;
  border: 1px solid #dadcdf;
`;

export const OrganizationCover = styled.div`
  position: relative;
  height: 100px;
  width: 100%;
  img {
    border-top-right-radius: 8px;
    border-top-left-radius: 8px;
  }
`;

export const OrganizationInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: -40px;
  padding: 0 16px 24px 16px;

  ${device.down.md`
    padding: 0 12px 24px 12px;
  `}
`;

export const OrganizationLogo = styled.div`
  position: relative;
  width: 80px;
  height: 80px;
  box-shadow: 0px 1px 8px 0px #00000014;
  border-radius: 8px;
  background-color: #ffffff;
  img {
    padding: 8px;
  }
`;

export const OrganizationName = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;

  .name {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
    color: #38383d;
    text-align: center;
  }

  .link {
    display: flex;
    gap: 4px;
    align-items: center;
    cursor: pointer;

    > span {
      font-size: 14px;
      line-height: 21px;
      color: var(--default);
    }
  }
`;

export const OrganizationInfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;

  .info {
    display: flex;
    justify-content: space-between;
    gap: 36px;

    .info-name {
      font-size: 14px;
      line-height: 21px;
      color: #808089;
      width: 86px;
      white-space: nowrap;
    }

    .info-value {
      font-size: 16px;
      line-height: 24px;
      color: #000000;
    }

    .ellipsis {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .area {
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }
`;
