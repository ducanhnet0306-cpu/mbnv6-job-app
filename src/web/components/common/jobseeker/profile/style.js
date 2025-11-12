import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ProfileWrapper = styled.div`
  width: 100%;
  z-index: 2;
  position: relative;

  > h3.title {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    margin-bottom: 16px;
  }

  ${device.down.lg`
    width: 100%;
  `}
`;

export const Content = styled.div`
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;

  ${device.down.md`
    gap: 16px;
  `}
`;

export const ContentProfile = styled.div`
  display: flex;
  gap: 2px;
  width: 100%;
`;

export const Profile = styled.div`
  display: flex;
  gap: 16px;
  width: 100%;

  .avatar {
    width: 120px;
    height: 120px;
    flex: none;
    position: relative;

    ${device.down.md`
      width: 80px;
      height: 80px;
    `}

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  ${device.down.md`
    flex-direction: column;
  `}
`;

export const ProfileInfo = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;

  ${device.down.lg`
    gap: 2px;
  `}

  ${device.up.lg`
    margin-top: 31px;
  `}
`;

export const BadgeWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  .satisfied-wrapper {
    width: ${props => (!props.hasProgressBar ? 'fit-content' : '100%')};
    max-width: 328px;
    display: ${props => props.isShowStatus && 'none'};
  }

  ${device.down.lg`
    gap: 16px;
 
  `}
`;

export const JobStatus = styled.div`
  height: 22px;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;

    color: ${props => props.color};
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
    }
  `}
`;

export const MissingFieldBadge = styled.span`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: #bf1d28;
  color: #fff;
  font-size: 10px;
  font-weight: 400;
  line-height: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: -5px;
  right: -5px;
  pointer-events: none;
`;

export const ProfileBadgeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;

  .full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;

    word-break: break-all;
  }
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 24px;
  align-items: flex-end;
  flex-direction: column;
  justify-content: flex-end;

  ${device.down.md`
    justify-content: space-between;
    width: 100%;
  `}
  .content-button {
    display: flex;
    gap: 8px;
  }
`;

export const Tooltip = styled.div`
  position: absolute;
  width: 177px;
  height: auto;
  padding: 6px;
  border-radius: 4px;
  background-color: #001018;
  text-align: center;
  bottom: 38px;
  left: -66px;

  .tooltip {
    font-family: Arial;
    font-size: 12px;
    font-weight: 400;
    line-height: 14px;
    color: var(--state-white);
  }

  &::before {
    content: ' ';
    left: 50%;
    border: solid transparent;
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
    border-width: 8px;
    margin-left: calc(9px * -1);
    top: 100%;
    border-top-color: #001018;
    ${device.down.md`
       left: 90%;
  `}
  }
  ${device.down.md`
       left: unset;
       right: 0px;
  `}
`;

export const WarningWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 48px 16px 24px;
  position: relative;

  .close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 24px;
    height: 24px;
    background: url('/icons/x-button.svg') center no-repeat;
  }

  p {
    text-align: center;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }
`;

export const UpdateStatus = styled.div`
  display: flex;
  gap: 16px;
  position: relative;

  span {
    font-size: 12px;
    font-weight: 400;
    line-height: 21px;
    color: #000000;
  }

  .flex {
    display: flex;
    gap: 4px;

    > img {
      cursor: pointer;
    }
  }

  ${device.down.md`
    gap: 8px;
    justify-content: space-between;
    padding-top: 11px;
    border-top: 1px solid #E4E8EA;
    margin-top: 8px;
     align-items: center;
  `}
  .status-action {
    position: relative;
  }
`;
