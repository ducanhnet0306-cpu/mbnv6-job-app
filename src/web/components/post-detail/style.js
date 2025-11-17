import { device, size } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const PostInfoWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 24px;
  row-gap: 16px;

  ${device.down.md`
    row-gap: 0px;
  `}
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
    background: #ffffff;
  `}
  .box-partner {
    ${device.down.lg`
      margin: 0 12px;
    `}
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
  max-width: 100%;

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
  flex-direction: column;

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
    gap: 8px;
    ${props => props.isJobDelete && `gap: 16px;`}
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
    &.suggest{
      padding: 16px 16px 0px;
    }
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
  z-index: 5;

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

  ${device.up.lg`
      right: 0px;
      top: 50px;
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

export const NoteServiceWrapper = styled.div`
  ${device.down.md`
    background-color: #ffffff;
  `}
`;

export const NoteService = styled.div`
  background-color: #dbeeff;
  border-radius: 16px;
  position: relative;

  > img {
    position: absolute;
    bottom: 0px;
    left: 16px;

    ${device.down.md`
      left: 8px;
    `}
  }
`;

export const ContentWrapper = styled.div`
  padding: 20px 160px 20px 116px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .title {
    font-weight: 600;
    color: #02296a !important;
    font-size: 16px !important;
    ${device.down.md`
      font-size: 12px !important;
    `}
  }

  .content {
    font-size: 14px;
    line-height: 150%;
    color: #212325;

    ${device.down.md`
      font-size: 10px;
    `}
  }

  button {
    width: fit-content;
    background: #ffffff;
    border: 1px solid #e3e3e5;
    border-radius: 8px;
    padding: 3px 12px;
    font-size: 12px;
    line-height: 18px;
  }

  ${device.down.md`
    padding: 40px 0px 16px 84px;
  `}
`;

export const WrapperBlockTime = styled.div`
  width: 100%;
  ${device.down.lg`
   padding: 24px 0;
   border-top: 1px solid #ecedef;
   border-bottom: 1px solid #ecedef;
  `}
`;
export const BlockTime = styled.div`
  width: 100%;
  padding: 16px;
  background-color: var(--state-white);
  border-radius: 8px;
  border: 1px solid #e3e3e5;
  display: flex;
  flex-direction: row;
  gap: 64px;
  justify-content: flex-start;
  ${device.down.lg`
     flex-direction: column;
     padding: 0;
     border: none;
     gap: 16px;
  `}
  > div {
    display: flex;
    flex-direction: column;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    gap: 4px;
    ${device.down.lg`
     flex-direction: row;
   `}
    .label {
      color: #717171;
      ${device.down.lg`
        &::after {
        content: ':';
       }
     `}
    }
    .value {
      color: #000;
    }
  }
`;

export const TitleBoxMain = styled.div`
  display: flex;
  align-items: start;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
`;

export const BoxExpired = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  ${device.down.lg`
    background-color: var(--state-white);
    gap: 16px;
    padding: 16px;
  `}
`;

export const WrapperExpire = styled.div`
  width: 100%;
  ${device.down.lg`
       background-color: var(--state-white);
       padding: 16px 12px 0px 12px;
  `}
  ${props =>
    props.isOver30 &&
    ` ${device.down.lg`
       padding: 0px;
  `}`}
`;

export const NoticeContent = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  border-radius: 8px;
  background-color: #dbeeff;
  flex: 1 1;
  ${device.down.lg`
     flex-direction: row;
     align-items: flex-end;
     padding: 0 8px;
  `}
  img {
    width: 90px;
    height: 110px;
  }

  .description {
    flex-basis: calc(100% - 90px);
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    ${device.down.lg`
      flex-direction: column;
      gap: 4px;
      align-items: flex-start;
       padding: 16px 0;
     `}

    .content {
      display: flex;
      flex-direction: column;
      width: 100%;
      gap: 4px;
      p {
        font-size: 14px;
        font-weight: 400;
        line-height: 21px;
        &.special {
          color: #02296a;
          font-size: 16px;
          font-weight: 700;
          line-height: 24px;
        }
        ${device.down.lg`
            font-size: 10px;
            line-height: 15px;
             &.special {
              font-size: 12px;
              line-height: 18px;
             }
         `}
      }
    }

    .button-scroll {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 165px;
      border-radius: 8px;
      border: 1px solid #e3e3e5;
      background-color: var(--state-white);
      color: #000;
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      height: 32px;
      cursor: pointer;
      ${device.down.lg`
       font-size: 12px;
       height: 24px;
       min-width: 145px;
     `}
    }
  }
`;

export const SimilarBoxExpired = styled.div`
  width: 100%;
  border-radius: 12px;
  border: 1px solid #ecedef;
  background-color: var(--state-white);
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 24px 24px 24px;
  ${device.down.lg`
    border-radius: 0;
    border:none;
    gap: 8px;
    padding: 16px 0;
  `}
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .title {
      font-size: 20px;
      font-weight: 700;
      line-height: 30px;
      ${device.down.lg`
        font-size: 16px;
        line-height: 24px;

     `}
    }
  }
  .arrow-button {
    ${device.up.lg`
      display:none;
  `}
  }
`;

export const SimilarBoxExpiredList = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(328px, 1fr));
  gap: 16px;
  row-gap: 24px;
  ${device.down.lg`
      row-gap: 16px;
  `}
`;

export const BannerPosting = styled.div`
  width: 744px;
  height: 136px;
  position: relative;
  margin: 0 auto;

  ${device.down.md`
    height: 100px;
    width: 336px;
  `}
`;

export const Banner = styled.div`
  width: 100%;
  height: 100%;
  background: url(/images/banner/banner-posting.png) center no-repeat;

  @media (max-width: 786px) {
    background: url(/images/banner/banner-posting-mobile.png) center no-repeat;
  }
`;

export const Click = styled.a`
  display: block;
  position: absolute;
  bottom: 24px;
  left: 24px;
  cursor: pointer;
  z-index: 2;
  font-weight: 600;
  font-size: 15px;
  line-height: 150%;
  color: #084ab9;
  background: #ffffff;
  border: 1px solid #084ab9;
  border-radius: 8px;
  padding: 8px 16px;

  ${device.down.md`
    padding: 3px 12px;
    bottom: 16px;
    left: 16px;
    font-size: 12px;
    border-radius: 6px;
  `}
`;

export const BoxSuggests = styled.div`
  width: 100%;
  .box-suggest {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 16px;
    border-radius: 12px;
    background-color: var(--state-white);
    ${device.down.lg`
     border-radius: 0px;
   `}

    ${device.down.sm`
     padding: 24px 0px 0px;
   `}
    .description {
      font-size: 18px;
      font-weight: 700;
      line-height: 27px;
      ${device.down.md`
       font-size: 16px;
       line-height: 24px;
    `}
    }
  }

  ${props =>
    props.isListing
      ? css`
          ${device.down.lg`
          padding-top: 8px;
        .box-suggest {
         padding: 0px 0 24px 0;
        }
      `}
        `
      : css`
          ${device.down.md`
          .box-suggest {
            padding-bottom:24px;
            border-bottom: 1px solid #ecedef;
          }
        `}
        `}
`;
export const BoxSuggestContent = styled.ul`
  width: 100%;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 16px;
  list-style-type: none;
  &.pc-only {
    max-height: 131px;
    overflow: hidden;
  }
  &.mobile-only {
    max-height: 278px;
    overflow: hidden;
  }
  li {
    position: relative;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    border-radius: 8px;
    padding: 6px 8px;
    background-color: #f2f2f2;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    letter-spacing: 0.1px;
    &:hover {
      background-color: var(--cement-lighter);
    }
    a {
      width: 100%;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      text-overflow: ellipsis;
      overflow: hidden;
      &::after {
        content: '';
        position: absolute;
        inset: 0.5px;
      }
    }
    &.out-limit {
      display: none;
    }
  }
`;
