import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const Profile = styled.div`
  display: flex;
  gap: 8px;

  img.avatar {
    border-radius: 50%;
    width: 48px;
    height: 48px;
  }
`;

export const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  max-width: calc(100% - 48px - 24px - 16px);

  .full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }

  .badge {
    height: 22px;
  }
`;

export const BadgeWrapper = styled.div`
  display: flex;
  gap: 16px;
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

export const ViewWrapper = styled.div`
  display: flex;
  gap: 4px;

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/jobseeker-eye.svg') center no-repeat;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
  }
`;

export const ViewButton = styled.button`
  margin-left: auto;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: url('/icons/personal/arrow-button.svg') center no-repeat;
`;

export const Content = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0px 2px 4px 0px #00000029;
  cursor: pointer;
  height: 87px;
`;

export const MobileWrapper = styled.div`
  margin-bottom: 8px;

  ${device.down.lg`
    background-color: #fff;
    padding: 16px;
    margin: 0;
  `}
`;

export const WarningAddField = styled.div`
  display: flex;
  gap: 2px;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/candidate-badge.svg') center no-repeat;
  }

  .name {
    color: #ffba00;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
  }
`;

export const NoProfile = styled.p`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--default);
`;
