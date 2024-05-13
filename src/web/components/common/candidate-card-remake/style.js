import { device } from '@/styles/break-points';
import { numberWithDots, toVnDate } from '@/utils/common';
import styled from 'styled-components';

export const CandidateCardWrapper = styled.div`
  width: calc(33.33333% - 13px);
  height: 160px;
  border: solid 1px #dadcdf;
  border-radius: 8px;
  position: relative;
  margin-top: 28px;
  transition: all 0.25s ease-out;

  &:hover {
    box-shadow: 0px 1px 8px 0px #00000029;
  }

  ${device.down.lg`
    margin-top: 48px;
    width: 100%;

    &:hover {
      box-shadow: none;
    }
  `}
`;

export const CandidateFlex = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const CandidateCover = styled.div`
  display: flex;
  height: 40px;
  position: relative;
  background-color: #f1f2f5;
  padding: 8px 0;
  border-top-right-radius: 7px;
  border-top-left-radius: 7px;

  .avatar {
    border-radius: 50%;
    position: absolute;
    left: 12px;
    top: -28px;
    object-fit: cover;
  }
`;

export const StatusAndGoodCandidate = styled.div`
  display: flex;
  gap: 10px;
  margin-left: 84px;
  padding-right: 10px;
`;

export const CandidateAvatarBackground = styled.div`
  background-color: ${props => props.bgColor};
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: -28px;
  left: 12px;

  span {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    color: #ffffff;
  }
`;

export const GoodCandidate = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  border: 1px solid #084ab9;
  padding: 3px 4px;
  border-radius: 6px;
  width: fit-content;

  span {
    color: #084ab9;
    font-size: 12px;
    line-height: 18px;
    white-space: nowrap;
  }
`;

export const CandidateStatus = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  border: 1px solid #078959;
  padding: 3px 4px;
  border-radius: 6px;
  width: fit-content;

  .icon {
    width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    font-size: 12px;
    font-weight: 400;
    line-height: 20px;
    color: ${props => props.color};
    white-space: nowrap;
  }
`;

export const CandidateContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 12px 16px 12px;
`;

export const CandidateNameWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 100%;

  a {
    font-size: 15px;
    line-height: 22.5px;
    font-weight: 700;
    color: #000;

    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  a::after {
    content: '';
    position: absolute;
    inset: -1px;
    z-index: 1;
  }
`;

const LocationAndUpdatedWrapper = styled.div`
  display: flex;
  gap: 32px;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  span {
    font-size: 13px;
    line-height: 19.5px;
    color: var(--gray70);
  }

  ${device.down.lg`
    span {
      line-height: 18px;
    }
  `}
`;

export const UpdatedAndView = ({ updated, view }) => (
  <LocationAndUpdatedWrapper>
    <Item>
      <img alt="updated" src="/icons/eye-fill.svg" />
      <span className="name">{numberWithDots(view || 0)} lượt xem</span>
    </Item>

    {updated && (
      <Item>
        <img alt="updated" src="/icons/potential-candidate-time.svg" />
        <span className="name">{toVnDate(updated)}</span>
      </Item>
    )}
  </LocationAndUpdatedWrapper>
);

export const CandidateJobName = styled.div`
  display: flex;
  gap: 4px;
  height: 40px;

  .icon {
    min-width: 16px;
    height: 16px;
    background: url('/icons/potential-candidate-job.svg') center no-repeat;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 19.5px;

    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  ${device.down.lg`
    height: 36px;
    .title {
      font-size: 12px;
      line-height: 18px;
    }
  `}
`;
