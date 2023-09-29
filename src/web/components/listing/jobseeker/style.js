import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const Profile = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  img.avatar {
    border-radius: 50%;
    width: 80px;
    height: 80px;
  }
`;

export const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }
`;

export const BadgeWrapper = styled.div`
  display: flex;
  gap: 16px;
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
  gap: 16px;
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

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #dadcdf;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  background-color: #fff;
  border: solid 1px var(--gray30);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 8px;

  ${device.down.lg`
    padding: 8px 16px;
  `}
`;

export const ContentProfile = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const ActionWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  row-gap: 16px;

  ${device.down.lg`
    button {
      width: fit-content;
    }
  `}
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
