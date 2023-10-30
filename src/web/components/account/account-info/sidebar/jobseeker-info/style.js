import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ProfileWrapper = styled.div`
  padding: 16px 8px;
  margin-bottom: 8px;
`;

export const Content = styled.div`
  border-radius: 8px;
  box-shadow: 0px 1px 4px 0px #00000033;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  cursor: pointer;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #dadcdf;
`;

export const ContentProfile = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Profile = styled.div`
  display: flex;
  gap: 8px;
  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;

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

  .full-name {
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

export const NoProfile = styled.div`
  width: 80%;

  padding: 10px;
  display: flex;
  align-items: center;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--default);
`;
