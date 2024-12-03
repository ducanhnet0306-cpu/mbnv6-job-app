import { device } from '@/styles/break-points';
import Link from 'next/link';
import styled from 'styled-components';

export const SidebarDetailWrapper = styled.div`
  max-width: 692px;
  width: 100%;
  border-radius: 16px;
  border: solid 1px var(--gray30);
  position: sticky;
  top: 10px;
  height: fit-content;
  margin-bottom: 12px;
  background-color: #ffffff;
`;

export const DetailHeader = styled.div`
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0px 1px 4px 0px #00000033;
  position: relative;
  border-top-right-radius: 16px;
  border-top-left-radius: 16px;

  span.company-name {
    font-size: 14px;
    line-height: 21px;
    color: #64646d;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }
  }
`;

export const DetailCompany = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  img.avatar {
    border: solid 1px #ecedef;
    border-radius: 50%;
  }

  button.close {
    flex: none;
    margin-left: auto;
    background-color: var(--gray30);
    width: 32px;
    height: 32px;
    border-radius: 40px;
    display: flex;

    > img {
      width: 20px;
      height: 20px;
      margin: auto;
    }
  }
`;

export const DetailTitle = styled.h2`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  color: #000;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    text-decoration: underline;
  }
`;

export const DetailSalary = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #bf1d28;
`;

export const Loading = styled.div`
  display: flex;
  width: 100%;
  height: calc(100vh - 20px);
  background-color: #fff;
  position: relative;
  border-radius: 16px;

  > * {
    margin: auto;
  }
`;

export const TimeAndLocation = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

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
  position: absolute;
  display: flex;
  gap: 16px;
  right: 16px;
  bottom: 12px;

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
  padding: 24px 16px;
  max-height: ${props => props.maxHeight};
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
  flex: none;
`;

export const DetailBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  > h3 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }

  > h4 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }
`;

export const ParameterListWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

export const ParameterList = styled.div`
  display: flex;
  flex-flow: column;
  gap: 16px;
  width: 50%;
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
  gap: 8px;
  margin-top: 8px;
`;

export const WarningWrapper = styled.div`
  margin-top: 16px;
`;

export const OrganizationInfoWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  border: 1px solid #dadcdf;
  padding: 16px 12px;
  border-radius: 8px;
  width: 100%;
`;

export const OrganizationLogo = styled.div`
  position: relative;
  width: 80px;
  height: 80px;
  box-shadow: 0px 1px 8px 0px #00000014;
  border-radius: 8px;
  flex: none;

  img {
    border-radius: 8px;
    padding: 8px;
  }
`;

export const OrganizationInfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const OrganizationName = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: none;

  .name {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
    color: #38383d;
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

export const OrganizationInformation = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;

  .info {
    display: flex;
    gap: 8px;

    .info-name {
      font-size: 14px;
      line-height: 21px;
      color: #808089;
      width: 60px;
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
