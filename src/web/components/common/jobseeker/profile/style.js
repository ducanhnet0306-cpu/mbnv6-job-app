import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ProfileWrapper = styled.div`
  width: calc(50% - 16px);

  cursor: pointer;

  > h3.title {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    margin-bottom: 16px;
  }

  ${device.down.lg`
    width: 100%;
  `}

  ${device.down.md`
    padding: 16px 16px 0 16px;
  `}
`;

export const Content = styled.div`
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0px 1px 4px 0px #00000033;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #dadcdf;
`;

export const ContentProfile = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const Profile = styled.div`
  display: flex;
  gap: 8px;

  .avatar {
    border-radius: 50%;
    width: 80px;
    height: 80px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
    }
  }
`;

export const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }

  ${device.down.lg`
    gap: 2px;
  `}
`;

export const BadgeWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 16px;
  row-gap: 2px;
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
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    color: ${props => props.color};
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
    }
  `}
`;

export const GoodCandidate = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/jobseeker-good-profile.svg') center no-repeat;
  }

  .name {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    color: var(--default);
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
    }
  `}
`;

export const DateWrapper = styled.div`
  display: flex;
  gap: 24px;
`;

export const DateItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .icon {
    width: 16px;
    height: 16px;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: var(--gray70);
  }

  &.updated .icon {
    background: url('/icons/clock.svg') center no-repeat;
  }

  &.view .icon {
    background: url('/icons/jobseeker-eye.svg') center no-repeat;
  }
`;

export const ActionWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  .button {
    width: fit-content;
  }
`;

export const UpdateStatus = styled.div`
  display: flex;
  gap: 4px;

  span {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
  }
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
