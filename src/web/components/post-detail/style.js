import { device, size } from '@/styles/break-points';
import { css, styled } from 'styled-components';

export const PostInfoWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 24px;
  row-gap: 16px;
`;

export const SimilarPostWrapper = styled.div`
  background-color: #fff;
  border-radius: 8px;
`;

export const SimilarPostHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 12px;
  background-color: var(--state-white);
  border-bottom: solid 1px var(--cement-lighter);

  > h3 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: var(--cement-darkest);
  }

  ${device.down.lg`
    padding: 16px 12px;
    font-size: 18px;
    line-height: 27px;
  `}
`;

export const ArrowButtons = styled.div`
  display: flex;
  gap: 8px;
  margin-left: auto;

  > button {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    padding: 4px;
    background-color: var(--gray30);

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }

    img {
      width: 24px;
      height: 24px;
    }
  }
`;

export const SimilarPostList = styled.div`
  padding: 16px 12px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  .job-item {
    width: 100%;
  }
`;

export const MainInfo = styled.div`
  width: calc(100% - 24px - 368px);
  border-radius: 8px;

  ${device.down.lg`
    width: 100%;
    border-radius: 0;
  `}
`;

export const PostSidebarWrapper = styled.div`
  flex: none;
  width: 368px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    width: 100%;
  `}
`;

export const PostSidebarButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  ${device.down.lg`
    display: none;
  `}
`;

const groupedButtonWrapperCss = css`
  width: 100%;
  padding: 0;
  gap: 0;
  height: 67px;

  button {
    flex-direction: column;
    gap: 4px;
    border: none;
    height: 100%;
    border-radius: 0;
  }
`;

export const PostSidebarMobileWrapper = styled.div`
  position: fixed;
  bottom: 0;
  z-index: 100;
  display: flex;
  gap: 8px;
  padding: 8px;
  width: 100%;
  height: 76px;
  background-color: var(--state-white);
  box-shadow: 0px 1px 4px 0px #00000033;

  ${device.up.lg`
    display: none;
  `}

  ${props => props.grouped && groupedButtonWrapperCss};
`;

const MobileButton = styled.button`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
  padding: 8px 16px;
  border: solid 1px currentColor;
  border-radius: 8px;
  height: 40px;
  justify-content: center;
  align-items: center;
`;

export const MessageButton = styled(MobileButton)`
  background-color: var(--state-white);
  order: ${props => props.order};
  position: relative;
  border-color: var(--default);

  a {
    color: var(--default);
    font-weight: 700;
    font-size: 15px;
    line-height: 23px;
  }

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  &::before {
    content: url('/icons/chat.svg');
  }
`;

export const ApplyButton = styled(MobileButton)`
  color: var(--state-white);
  background-color: var(--green-default);
  order: 2;
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;

  &::before {
    content: url('/icons/apply.svg');
  }

  &:disabled {
    opacity: 0.5;
  }
`;

export const CallButton = styled(MobileButton)`
  background-color: var(--state-white);
  order: ${props => props.order};
  position: relative;
  border-color: var(--default);

  a {
    color: var(--default);
    font-weight: 700;
    font-size: 15px;
    line-height: 23px;
  }

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  &::before {
    content: url('/icons/phone.svg');
  }
`;

export const UserInfoWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  img {
    width: 56px;
    height: 56px;
    border-radius: 50%;
  }

  span {
    line-height: 24px;
  }
`;

export const SliderWrapper = styled.div`
  .slick-slider {
    .slick-arrow {
      background-color: #fff;
      opacity: 1;
    }

    .slick-prev {
      left: 8px;
    }

    .slick-next {
      right: 8px;
    }

    .slick-track {
      display: flex;
      gap: 16px;

      &::before {
        display: none;
      }
    }
  }
`;

export const ImageItemWrapper = styled.div`
  width: 240px !important;
  height: 135px;
  cursor: zoom-in;
  border-radius: 8px;
  border: solid 1px #ecedef;

  img {
    border-radius: 8px;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ImageReaction = styled.div`
  display: flex;
  gap: 10px;
  position: absolute;
  top: 16px;
  right: 12px;
`;

const RoundedButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #dadcdfb2;
  background-repeat: no-repeat;
  background-position: center;

  ${device.up.lg`
    &:hover {
      background-color: #dadcdf;
    }
  `}
`;

export const LikeButton = styled(RoundedButton)`
  background-image: url('/icons/heart-white.svg');
  background-color: ${props => (props.liked ? '#FF641E' : '#dadcdfb2')};

  @media (min-width: ${size.lg}px) {
    &:hover {
      background-color: ${props => (props.liked ? '#f99d75' : '#dadcdf')};
    }
  }
`;

export const ImageCount = styled.div`
  position: absolute;
  right: 0;
  bottom: 14px;
  border-radius: 40% 0 0 40%;
  background-color: #dadcdfb2;
  padding: 6px 11px;
  font-size: 13px;
  line-height: 19.5px;
`;

export const JobHeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  background-color: var(--state-white);
  border-radius: 8px;
  position: relative;

  ${device.down.lg`
    border-radius: 0;
    box-shadow: 0px 4px 8px 0px #00000014;
    padding: 16px;
  `}
`;

export const JobHeaderInfo = styled.div`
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

  ${device.up.lg`
    display: none;
  `}
`;

export const Divider = styled.div`
  flex: none;
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

export const JobLocationAndTime = styled.div`
  display: flex;
  gap: 8px 16px;
  max-width: 447px;
  flex-wrap: wrap;

  .item {
    display: flex;
    gap: 2px;
    align-items: center;

    img {
      width: 16px;
      height: 16px;
    }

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
  bottom: 24px;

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

  @media (max-width: ${size.lg}px) {
    margin-top: 16px;
    position: static;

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
  }
`;

export const PostTitle = styled.h1`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #000;

  ${device.down.lg`
    font-size: 15px;
    line-height: 23px;
  `}
`;

export const PostSalary = styled.div`
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #bf1d28;

  ${device.down.lg`
    font-size: 15px;
    line-height: 23px;
  `}
`;

export const JobCompanyWrapper = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-radius: 8px;
  background-color: var(--state-white);

  > h4 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }

  .creator {
    display: flex;
    align-items: center;
    gap: 16px;

    img.avatar {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      border: solid 1px #ecedef;
    }

    span {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      color: #000;
    }
  }
`;

export const JobBodyWrapper = styled.div`
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fff;
  border-radius: 8px;

  ${device.down.lg`
    padding: 16px 16px 24px;
    border-radius: 0;
  `}
`;

export const JobBodyMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const ParameterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: var(--state-white);

  > h2 {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: var(--cement-darkest);
  }
`;

export const ParameterListWrapper = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 24px 16px;
`;

export const ParameterList = styled.div`
  display: flex;
  flex-flow: column;
  gap: 16px;
  width: calc(50% - 16px);

  ${device.down.lg`
    gap: 24px;
    width: 100%;
  `}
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

export const DetailBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  > h3.title,
  h4.title {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
  }
`;

export const JobDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  h2.title {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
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
  padding-top: 8px;
  justify-content: space-between;

  ${device.down.lg`
    gap: 12px;

    button {
      padding: 6px 8px !important;
      
      span {
        font-weight: 400 !important;
        white-space: pre;
      }
    }
  `}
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

export const NameWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const BadgeLoyal = styled.div`
  width: fit-content;
  background-color: #46cbe9;
  padding: 3px 12px;
  border-radius: 8px;

  .loyal {
    font-family: Arial;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #ffffff !important;
  }
`;

export const MobileWarningWrapper = styled.div`
  margin-top: 6px;
  background-color: #fff;
`;

export const OrganizationWrapper = styled.div`
  border-radius: 8px;
  background-color: #ffffff;

  ${device.down.md`
    margin: 0 12px;
  `}
`;

export const OrganizationCover = styled.div`
  position: relative;
  height: 100px;
  width: 100%;
  min-width: 336px;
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
    border-radius: 8px;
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
