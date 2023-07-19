import styled from "styled-components";
import { Resources, Constant } from "resources";
import { device } from "styles/break-points";

export const CommonIcon = styled.span`
  background-color: transparent;
  display: inline-block;
  background-image: url("${Resources.icon.backgroundIcons}");
`;

const ImageStarWrap = styled.div`
  position: absolute;
  padding: 0px 8px;
  border-radius: 4px;
  background: ${props =>
    props.isManager
      ? Constant.badgeServicesManager[props.star].background
      : Constant.badgeServices[props.star].background};
  top: 4px;
  left: 4px;
  height: 18px;
  display: flex;
  justify-content: center;
  align-items: center;
  span {
    font-weight: 700;
    font-size: 11px;
    color: var(--state-white);
    ${device.down.md`
      font-size: 8px;
    `}
  }
`;

export const ImageStar = ({ star, isAd }) => {
  return (
    <ImageStarWrap star={isAd ? "1024" : star}>
      <span>{Constant.badgeServices[isAd ? "1024" : star].label}</span>
    </ImageStarWrap>
  );
};

export const ImageStarManager = ({ star }) => {
  return (
    <ImageStarWrap star={star} isManager={true}>
      <span>{Constant.badgeServicesManager[star].label}</span>
    </ImageStarWrap>
  );
};

export const LoadingIcon = styled.span.attrs(props => ({
  className: "loading"
}))`
  width: ${props => props.width || "24px"};
  height: ${props => props.height || "24px"};
  top: ${props => props.top || "10px"};
  right: ${props => props.right || "10px"};
`;

export const CloseIcon = styled.span`
  position: absolute;
  top: ${props => props.top || "10px"};
  right: ${props => props.right || "10px"};
  width: 16px;
  height: 16px;

  &:before,
  &:after {
    position: absolute;
    left: 7px;
    content: " ";
    height: 16px;
    width: 1.5px;
    width: 0.094rem;
    background-color: #717375;
  }
  &:before {
    transform: rotate(45deg);
  }
  &:after {
    transform: rotate(-45deg);
  }
`;

export const CameraIcon = styled.span`
  position: absolute;
  width: 24px;
  height: 20px;
  color: var(--state-white);
  font-size: 12px;
  text-align: center;
  background-image: url(${Resources.icon.staticUrl}/icons/common/common.svg);
  background-position: 0px -242px;
  ${device.up.lg`
    bottom: 8px;
    right: 8px;
  `};
  ${device.down.lg`
    bottom: 6px;
    right: 6px;
  `};
`;

export const ChevronLeftIcon = styled.span`
  width: ${props => props.width || "10px"};
  height: ${props => props.height || "18px"};
  position: absolute;
  background-size: cover;
  background-image: url("data:image/svg+xml,%0A%3Csvg width='10' height='18' viewBox='0 0 10 18' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M9 1L1 9L9 17' stroke='%23454749' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E%0A");
`;

export const MapIcon = styled.span`
  width: ${props => props.width || "16px"};
  height: ${props => props.height || "16px"};
  left: 0;
  top: 2px;
  position: absolute;
  background-size: cover;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 33 33'%3E%3Cpath d='M16 30.332c-0.57 0-1.106-0.29-1.396-0.756l-8.252-13.27c-0.886-1.456-1.352-3.096-1.352-4.752 0-5.452 4.934-9.888 11-9.888s11 4.436 11 9.888c0 1.656-0.464 3.296-1.346 4.742l-8.258 13.278c-0.296 0.47-0.83 0.758-1.396 0.758zM16 3.666c-4.962 0-9 3.538-9 7.888 0 1.29 0.364 2.57 1.054 3.704l7.946 12.776 7.95-12.786c0.686-1.124 1.050-2.404 1.050-3.694 0-4.348-4.038-7.888-9-7.888zM16 16.11c-2.758 0-5-2.044-5-4.556s2.244-4.554 5-4.554c2.756 0 5 2.044 5 4.556s-2.242 4.554-5 4.554zM16 9c-1.654 0-3 1.146-3 2.556s1.346 2.554 3 2.554c1.654 0 3-1.146 3-2.556s-1.346-2.554-3-2.554z'%3E%3C/path%3E%3C/svg%3E");
`;

export const ClockIcon = styled.span`
  width: ${props => props.width || "16px"};
  height: ${props => props.height || "16px"};
  left: 0;
  top: 2px;
  position: absolute;
  background-size: cover;
  background-image: url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M22.254 15.63h-5.392v-6.484c0-0.544-0.444-0.988-0.988-0.988s-0.99 0.442-0.99 0.988v7.472c0 0.546 0.444 0.988 0.988 0.988h6.38c0.546 0 0.988-0.442 0.988-0.988 0.002-0.546-0.44-0.988-0.986-0.988zM16 4c-6.626 0-12 5.372-12 12 0 6.626 5.374 12 12 12s12-5.374 12-12c0-6.628-5.374-12-12-12zM16 26c-5.524 0-10-4.476-10-10s4.476-10 10-10 10 4.476 10 10-4.476 10-10 10z'%3E%3C/path%3E%3C/svg%3E");
`;

export const AlertReportIcon = styled.span`
  width: ${props => props.width || "16px"};
  height: ${props => props.height || "16px"};
  left: ${props => props.left || "10px"};
  position: absolute;
  background-size: cover;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M16 2.899l13.409 26.726h-26.819l13.409-26.726zM16 0c-0.69 0-1.379 0.465-1.903 1.395l-13.659 27.222c-1.046 1.86-0.156 3.383 1.978 3.383h27.166c2.134 0 3.025-1.522 1.978-3.383h0l-13.659-27.222c-0.523-0.93-1.213-1.395-1.903-1.395v0z'%3E%3C/path%3E%3Cpath d='M18 26c0 1.105-0.895 2-2 2s-2-0.895-2-2c0-1.105 0.895-2 2-2s2 0.895 2 2z'%3E%3C/path%3E%3Cpath d='M16 22c-1.105 0-2-0.895-2-2v-6c0-1.105 0.895-2 2-2s2 0.895 2 2v6c0 1.105-0.895 2-2 2z'%3E%3C/path%3E%3C/svg%3E");
`;

export const ShareIcon = styled.span`
  width: ${props => props.width || "18px"};
  height: ${props => props.height || "18px"};
  left: ${props => props.left || "10px"};
  position: absolute;
  background-size: cover;
  background-image: url("data:image/svg+xml,%0A%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M17.3332 8.4C18.8059 8.4 19.9998 7.19117 19.9998 5.7C19.9998 4.20883 18.8059 3 17.3332 3C15.8604 3 14.6665 4.20883 14.6665 5.7C14.6665 7.19117 15.8604 8.4 17.3332 8.4Z' stroke='%23454749' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M6.66667 14.7C8.13943 14.7 9.33333 13.4912 9.33333 12C9.33333 10.5089 8.13943 9.30005 6.66667 9.30005C5.19391 9.30005 4 10.5089 4 12C4 13.4912 5.19391 14.7 6.66667 14.7Z' stroke='%23454749' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M17.3332 21.0001C18.8059 21.0001 19.9998 19.7913 19.9998 18.3001C19.9998 16.8089 18.8059 15.6001 17.3332 15.6001C15.8604 15.6001 14.6665 16.8089 14.6665 18.3001C14.6665 19.7913 15.8604 21.0001 17.3332 21.0001Z' stroke='%23454749' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M8.96875 13.3589L15.0399 16.9409' stroke='%23454749' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M15.031 7.05908L8.96875 10.6411' stroke='%23454749' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E%0A");
`;
