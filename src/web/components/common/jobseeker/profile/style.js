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
    margin-top: 65px;
  `}
`;

export const BadgeWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  .satisfied-wrapper {
    width: ${props => (!props.hasProgressBar ? 'fit-content' : '100%')};
    max-width: 328px;
    display: ${props => props.isShowStatus && 'none'};
  }

  ${device.down.lg`
    flex-direction: column;
    gap: 8px;
  `}
`;

export const JobStatus = styled.div`
  height: 24px;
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
  margin-top: 16px;

  ${device.down.md`
    justify-content: space-between;
    width: 100%;
  `}
`;
