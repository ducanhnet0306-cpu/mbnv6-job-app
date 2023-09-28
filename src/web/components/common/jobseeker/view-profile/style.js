import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ViewProfileContent = styled.div`
  margin: 16px 0;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Profile = styled.div`
  display: flex;
  gap: 8px;

  img.avatar {
    border-radius: 50%;
    width: 80px;
    height: 80px;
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

export const BlockWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .title {
    font-size: 13px;
    font-weight: 700;
    line-height: 20px;
  }
`;

export const Description = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  border-bottom: solid 1px #ecedef;

  .label {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;
  }

  .value {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;

    &.tags {
      display: flex;
      gap: 8px;
    }

    .tag-item {
      padding: 2px 8px;
      border-radius: 4px;
      background-color: #edf8fc;
    }
  }
`;

export const ModalFooter = styled.div`
  position: sticky;
  bottom: 0;
  background-color: #ffffff;
  z-index: 999;
  border-top: solid 1px #ebebf0;

  ${device.up.lg`
    padding: 12px 16px 24px 16px;
    border-bottom-left-radius: 24px;
    border-bottom-right-radius: 24px;
  `}
  ${device.down.lg`
    width: 100%;
    position: fixed;
    padding: 8px 8px 24px 8px;
  `}
`;
