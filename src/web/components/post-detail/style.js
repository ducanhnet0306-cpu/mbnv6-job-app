import { device, size } from '@/styles/break-points';
import { css, styled } from 'styled-components';

export const PostInfoWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 24px;
  row-gap: 8px;
`;

export const SimilarPostWrapper = styled.div`
  border: solid 1px var(--gray30);
  border-radius: 8px;
`;

export const SimilarPostHeader = styled.h2`
  padding: 16px;
  font-size: 24px;
  line-height: 32px;
  color: var(--cement-darkest);
  background-color: var(--state-white);
  border-bottom: solid 1px var(--cement-lighter);

  ${device.down.lg`
    padding: 16px 12px;
    font-size: 18px;
    line-height: 27px;
  `}
`;

export const SimilarPostList = styled.div`
  padding: 16px 8px 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  background-color: var(--state-white);

  ${device.down.lg`
    gap: 1px;
    padding: 0;
    padding-bottom: 24px;
  `}

  > div:last-child > div {
    border-bottom: none;
  }
`;

export const MainInfo = styled.div`
  width: calc(100% - 24px - 314px);

  ${device.down.lg`
    width: 100%;
  `}
`;

export const PostSidebarWrapper = styled.div`
  position: sticky;
  top: 12px;
  flex: 314px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 8px;
  border: solid 1px var(--cement-lighter);
  background-color: var(--state-white);
  height: fit-content;

  ${device.down.lg`
    padding: 16px 12px;
    position: static;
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
  /* width: 652px; */
  height: 495px;
  position: relative;

  .slick-slider {
    button.slick-prev {
      left: 17px;
    }

    button.slick-next {
      right: 17px;
    }

    .slick-list {
      border-radius: 8px;
      border: solid 1px #ecedef;
      overflow: hidden !important;
    }
  }

  @media (max-width: ${size.lg}px) {
    height: 281px;

    .slick-slider {
      button.slick-prev {
        left: 12px;
      }

      button.slick-next {
        right: 12px;
      }
    }
  }
`;

export const ImageItemWrapper = styled.div`
  /* width: 652px; */
  height: 495px;
  background-color: #ecedef;
  cursor: zoom-in;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: ${size.lg}px) {
    height: 281px;
    width: 100%;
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

export const ShareButton = styled(RoundedButton)`
  background-image: url('/icons/share.svg');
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

export const JobInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border: solid 1px var(--gray30);
  border-radius: 8px;
  background-color: var(--state-white);

  ${device.down.lg`
    border-radius: 0;
    gap: 8px;
  `}
`;

export const JobInfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h1 {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;

    &.title {
      color: var(--cement-darkest);
    }

    &.salary {
      color: #d14200;
    }
  }

  img {
    margin-right: 8px;
    width: 16px;
    height: 16px;
  }

  span {
    font-size: 16px;
    line-height: 24px;

    &.expired {
      font-weight: 700;
    }
  }
`;

export const JobCompanyWrapper = styled.div`
  padding: 16px;
  display: flex;
  gap: 16px;
  align-items: center;
  background-color: var(--state-white);

  img.avatar {
    width: 64px;
    height: 64px;
    border-radius: 50%;
  }

  img.verified {
    margin-left: 4px;
    width: 24px;
    height: 24px;
  }

  a {
    display: block;
    margin-top: 4px;
    font-size: 13px;
    font-weight: 400;
    line-height: 19.5px;
    color: var(--blue70);
  }

  span {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  ${device.down.lg`
    padding: 16px 12px;
  `}
`;

export const ParameterWrapper = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: var(--state-white);

  h1 {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: var(--cement-darkest);
  }

  ${device.down.lg`
    padding: 16px 12px;
  `}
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
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;

  font-size: 14px;
  line-height: 21px;

  ${device.down.lg`
    display: block;
  `}
`;

export const ParameterLabel = styled.div`
  font-weight: 700;
  display: flex;
  gap: 4px;
  align-items: center;

  .label {
    white-space: nowrap;
    &::after {
      content: ':';
    }
  }

  @media (max-width: ${size.lg}px) {
    gap: 2px;
    margin-bottom: 2px;

    .label::after {
      display: none;
    }
  }
`;

export const ParameterIcon = styled.span`
  width: 24px;
  height: 24px;
  scale: 0.8;
  background: url('/images/category-desktop.png') center no-repeat;
  background-position: ${props =>
    `-${props.position?.x}px -${props.position?.y}px`};

  ${device.down.lg`
    background-image: url('/images/category-mobile.png');
  `};
`;

export const JobDescription = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: solid 1px var(--gray30);
  border-radius: 8px;
  background-color: var(--state-white);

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

  ${device.down.lg`
    padding: 16px 12px;
  `}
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

  ${device.down.lg`
    gap: 12px;

    button {
      padding: 6px 8px !important;
      width: fit-content;
      
      span {
        font-weight: 400 !important;
        white-space: pre;
      }
    }
  `}
`;

export const NoteService = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  background-color: #dadcdf;
  margin-bottom: 16px;
  padding: 12px;
  border-radius: 8px;

  div {
    width: 100%;
    p {
      white-space: nowrap;
      ${device.down.md`
        font-size: 12px !important;
      `}
    }
  }

  img {
    width: 80px;
    height: 80px;

    ${device.down.md`
      width: 48px;
      height: 48px;
    `}
  }

  ${device.down.md`
    border-radius: 0px;
    gap: 4px;
    padding: 8px;
  `}
`;
