import { Resources } from "@/resources";
import { device, size } from "@/styles/break-points";
import { styled } from "styled-components";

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

export const SimilarPostItemWrapper = styled.div`
  flex-basis: calc(50% - 16px);

  ${device.down.lg`
    flex-basis: 100%;
  `}
`;

export const MainInfo = styled.div`
  width: calc(100% - 24px - 314px);

  ${device.down.lg`
    width: 100%;
  `}
`;

export const PostSidebarWrapper = styled.div`
  flex: 314px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: 8px;
  border: solid 1px var(--cement-lighter);
  background-color: var(--state-white);
  height: fit-content;
`;

export const PostSidebarButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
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
  width: 652px;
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
    max-width: 360px;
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
  width: 652px;
  height: 495px;
  background-color: #ecedef;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: ${size.lg}px) {
    max-width: 360px;
    height: 281px;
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

  &:hover {
    background-color: #dadcdf;
  }
`;

export const ShareButton = styled(RoundedButton)`
  background-image: url(${Resources.icon.backgroundIcons});
  background-position: -497px -101px;
`;

export const LikeButton = styled(RoundedButton)`
  background-image: url(${Resources.icon.backgroundIcons});
  background-position: -320px -188px;
  background-color: ${props => (props.liked ? "var(--default)" : "#dadcdfb2")};

  &:hover {
    background-color: ${props => (props.liked ? "#3d83f4" : "#dadcdf")};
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
`;

export const JobCompanyWrapper = styled.div`
  padding: 16px 8px;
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
`;

export const ParameterWrapper = styled.div`
  padding: 16px 8px;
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
    padding: 16px;
  `}
`;

export const ParameterList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 16px;
`;

export const ParameterItem = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
  width: calc(50% - 16px);

  font-size: 14px;
  line-height: 21px;

  .label {
    font-weight: 700;

    &::after {
      content: ":";
    }
  }

  img {
    width: 20px;
    height: 20px;
  }
`;

export const JobDescription = styled.div`
  padding: 16px 8px;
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
    padding: 16px;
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
    gap: 4px;
  `}
`;
