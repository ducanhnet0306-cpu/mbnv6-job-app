import { device } from '@/styles/break-points';
import styled from 'styled-components';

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
