import { JobStatus } from '@/components/common/jobseeker/profile/style';
import { device } from '@/styles/break-points';
import { getCandidateStatus, toVnDate } from '@/utils/common';
import styled from 'styled-components';

export const CandidatesWrapper = styled.div`
  width: var(--employer-container-width);
  border-radius: 4px;

  ${device.down.lg`
    width: 100%;
  `}
`;

export const CandidatesContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const TitleWrapper = styled.div`
  ${device.up.lg`
    margin-bottom: 16px;
    display: flex;
    gap: 32px;
    align-items: center;
    padding: 16px 24px 0 24px;
  `}
  display: none;
  h4 {
    color: var(--cement-darkest);
    font-size: 24px;
    font-weight: 400;
    line-height: 28px;
    ${device.down.lg`
      font-size: 18px;
      font-weight: 700;
      line-height: 24px;
    `}
  }

  span {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;

    ${device.down.lg`
      font-size: 18px;
      font-weight: 700;
      line-height: 24px;
    `}
  }
`;

export const NoDataWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 0px 24px 0px;
  height: calc(100vh - 94px - 84px - 24px);
  ${device.up.lg`
    border-top: 1px solid var(--cement-lighter);
    min-height: 790px;
  `}
  p {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
  }
`;

export const ImageNoDataWrapper = styled.div`
  width: 168px;
  height: 168px;
  margin-top: 24px;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ButtonMore = styled.div`
  background-color: #084ab9;
  width: 336px;
  height: 40px;
  margin-top: 32px;
  border-radius: 8px;
  cursor: pointer;
  position: relative;

  p {
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 15px;
    line-height: 22.5px;
    font-weight: 700;
    padding-top: 8.5px;
  }

  ::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
`;

export const ButtonSearchWhite = styled.button`
  height: 40px;
  width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('/icons/search-icon.svg');
  background-size: cover;
  background-repeat: no-repeat;
  background-color: var(--state-white);
  border: none;
  width: 20px;
  height: 20px;
`;

export const CandidatesListWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 24px;
  background-color: var(--state-white);
  border-radius: 4px;
  ${device.up.lg`
    height: auto;
  `}

  ${device.down.md`
    padding: 0;
  `}
`;

export const CandidatesContentTitle = styled.div`
  display: flex;
  flex-direction: column;
  background-color: var(--state-white);
  border-radius: 4px;
`;

export const TitleCandidatesWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 16px;
  padding: 18.5px 16px;
  background-color: #f4f3f6;

  ${device.down.lg`
    display: none;
  `}
`;

export const TitleCandidate = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  color: #717171;
  width: 100%;

  &.candidate {
    flex: none;
    width: 100%;
    max-width: 320px;
  }

  &.classified,
  &.job-types {
    max-width: 257px;
  }

  &.status {
    max-width: 132px;
  }
`;

export const CandidateWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 16px;
  padding: 16px 16px 24px 16px;
  border-bottom: 1px solid #ecedef;
  border-left: 1px solid #ecedef;
  border-right: 1px solid #ecedef;
  cursor: pointer;
`;

export const CandidateInfoWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 320px;
  flex: none;

  ${device.down.lg`
    width: 100%;
  `}
`;

export const ImageWrapper = styled.div`
  width: 80px;
  height: 80px;
  position: relative;
  flex: none;

  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
  }

  ${device.down.lg`
    img.avatar {
      border-radius: 4px;
    }
  `}
`;

export const CandidateInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: calc(100% - 80px);
  flex: 1;

  ${device.down.lg`
    width: calc(100% - 80px - 8px);
  `}
`;

export const FullName = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 21px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const BadgeWrapper = styled.div`
  display: flex;
  gap: 16px;
  white-space: nowrap;
`;

export const DateWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

export const LocationItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .icon {
    width: 16px;
    height: 16px;
    background: ${props =>
      props.isFillIcon
        ? `url('/icons/location-icon-fill.svg') center no-repeat`
        : `url('/icons/location.svg') center no-repeat`};
  }

  .title {
    font-size: 12px;
    line-height: 18px;
    color: var(--gray70);
  }
`;

export const DateItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .icon {
    width: 16px;
    height: 16px;
    background: ${props =>
      props.isFillIcon
        ? `url('/icons/clock-fill.svg') center no-repeat`
        : `url('/icons/clock.svg') center no-repeat`};
  }

  .title {
    font-size: 12px;
    line-height: 18px;
    color: var(--gray70);
  }
`;

export const ClassifiedWrapper = styled.div`
  display: flex;
  gap: 4px;
  width: 100%;
  max-width: 257px;

  ${device.down.md`
    width: 100%;
    max-width: 100%;
  `}
`;

export const IconClassified = styled.div`
  width: 16px;
  height: 16px;
  background: url('/icons/classified-icon.svg') center no-repeat;
`;

export const ClassifiedContent = styled.div`
  font-size: 14px;
  line-height: 21px;
  color: var(--gray70);
  width: 100%;
  position: relative;

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/job-icon.svg') center no-repeat;
  }

  .mbn {
    position: absolute;
  }

  a {
    color: #084ab9;
    text-decoration: underline;

    text-overflow: ellipsis;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    word-break: break-word;

    text-indent: 86px;
  }
`;

export const JobWrapper = styled.div`
  display: flex;
  gap: 4px;
  width: 100%;
  max-width: 257px;

  ${device.down.md`
    max-width: 100%;
    width: 100%;
  `}

  .icon {
    height: 16px;
    width: 16px;
    background: url('/icons/job-icon.svg') center no-repeat;
  }

  .title {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;

    ${device.down.md`
      overflow: hidden;
      word-wrap: no-wrap;
      text-overflow: ellipsis;
    `}
  }
`;

export const StatusWrapper = styled.div`
  width: 100%;
  max-width: 132px;
`;

export const StatusContent = styled.div`
  position: relative;
  &.circle {
    padding: 2px 12px 2px 24px;
    &:after {
      content: '';
      position: absolute;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      top: 7px;
      left: 8px;
      ${device.down.md`
        left: 2px;
      `};
    }
  }
  &.box-status-1 {
    background-color: #bf1d28;
    color: var(--state-white);
    width: max-content;
    height: 28px;
    padding: 4px 16px;
    text-align: center;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    ${device.down.md`
      position: absolute;
      top: 0;
      right: 0;
      border-top-right-radius: 8px;
      border-top-left-radius: 0px;
      border-bottom-right-radius: 0px;
      border-bottom-left-radius: 8px
    `}
  }
  &.box-status-2 {
    background-color: #fff;
    color: #4644af;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    border: 1px solid #4644af;
    border-radius: 8px;
    width: max-content;
    height: 28px;
    padding: 4px 8px 4px 24px;

    ${device.down.md`
      color: #000000;
      border: none;
    `}

    &:after {
      background-color: #4644af;
    }
  }
  &.box-status-3 {
    background-color: #fff;
    color: #078959;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    border: 1px solid #078959;
    border-radius: 8px;
    width: max-content;
    height: 28px;
    padding: 4px 8px 4px 24px;

    ${device.down.md`
      color: #000000;
      border: none;
    `}

    &:after {
      background-color: #078959;
    }
  }
  &.box-status-4 {
    background-color: #fff;
    color: #bf1d28;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    border: 1px solid #bf1d28;
    border-radius: 8px;
    width: max-content;
    height: 28px;
    padding: 4px 8px 4px 24px;

    ${device.down.md`
      color: #000000;
      border: none;
    `}

    &:after {
      background-color: #bf1d28;
    }
  }
`;

const StatusUndefined = styled.div`
  width: max-content;
  border-radius: 8px;
  background-color: #f4f3f6;
  color: #b1b3b5;
  display: flex;
  gap: 2px;
  align-items: center;
  padding: 8px 6px;

  span {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
  }
`;

const IconPlus = styled.div`
  width: 20px;
  height: 20px;
  background: url('/icons/icon-plus.svg') center no-repeat;
`;

export const PaginationWrapper = styled.div`
  text-align: center;
  margin-top: 24px;
  ${device.down.lg`
    text-align: center;
    margin-bottom: 24px;
    margin-top: 0;
  `}
`;

export const Badge = ({ item }) => {
  const candidateStatus = getCandidateStatus(item?.is_ready);
  return (
    <>
      {item?.is_ready && (
        <BadgeWrapper>
          <JobStatus icon={candidateStatus.icon} color={candidateStatus.color}>
            <span className="icon"></span>
            <span className="name">{candidateStatus.name}</span>
          </JobStatus>
        </BadgeWrapper>
      )}
    </>
  );
};

export const RenderDate = ({ item, location, isFillIcon = true }) => {
  return (
    <DateWrapper>
      {location && (
        <LocationItem isFillIcon={isFillIcon}>
          <span className="icon"></span>
          <span className="title">{location}</span>
        </LocationItem>
      )}

      <DateItem isFillIcon={isFillIcon}>
        <span className="icon"></span>
        <span className="title">{toVnDate(item?.updated)}</span>
      </DateItem>
    </DateWrapper>
  );
};

export const Status = ({ item }) => {
  return (
    <StatusWrapper>
      {item.is_read && item.status_id == 1 ? (
        <StatusUndefined>
          <IconPlus />
          <span>Thêm trạng thái</span>
        </StatusUndefined>
      ) : (
        <StatusContent
          className={` box-status-${item.status_id} ${
            item.status_id != 1 && 'circle'
          }`}
        >
          {item?.status_name}
        </StatusContent>
      )}
    </StatusWrapper>
  );
};
