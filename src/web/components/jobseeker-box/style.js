import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const Profile = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const GoodCandidate = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  width: fit-content;
  border-radius: 16px;
  padding: 4px 8px;
  background-color: var(--default);

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/satisfied-badge.svg') center no-repeat;
  }

  .name {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;

    color: #fff;
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
    }
  `}
`;

export const Content = styled.div`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0px 2px 4px 0px #00000029;
  min-height: 87px;

  ${props => props.css}
`;

const ProgressbarWrapper = styled.div`
  max-width: calc(100% - 145px);
  width: 100%;
  height: 6px;
  background-color: #fff;
  border-radius: 8px;

  .actived {
    height: 6px;
    border-radius: 8px;
    background-color: #c6cb16;
    width: ${props => props.percentage + '%'};
  }
`;
const Progressbar = ({ percentage = 0 }) => (
  <ProgressbarWrapper percentage={percentage * 100}>
    <div className="actived"></div>
  </ProgressbarWrapper>
);

const SatisfiedStatus = ({ jobseeker }) => (
  <>
    {jobseeker.is_satisfied ? (
      <GoodCandidate>
        <span className="icon" />
        <span className="name">Hồ sơ tốt</span>
      </GoodCandidate>
    ) : (
      <WarningAddField>
        <div className="text">
          <span className="icon" />
          <span className="name">Hồ sơ tốt:</span>
          <span>Cần {jobseeker.missing_fields} mục</span>
        </div>
        <Progressbar percentage={jobseeker.complete_percentage} />
      </WarningAddField>
    )}
  </>
);

const ReviewStatusWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  width: fit-content;
  border-radius: 16px;
  padding: 4px 8px;
  background-color: ${props => props.bgrColor};

  .icon {
    width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;

    color: ${props => props.textColor || '#fff'};
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
    }
  `}
`;

const ReviewStatus = ({ icon, bgrColor, title, color }) => (
  <ReviewStatusWrapper icon={icon} bgrColor={bgrColor} textColor={color}>
    <span className="icon" />
    <span className="name">{title}</span>
  </ReviewStatusWrapper>
);

export const ProfileStatus = ({ jobseeker }) => {
  if (jobseeker.process_state === Constant.reviewStatus.waiting) {
    if (!jobseeker.is_satisfied) {
      return (
        <WarningAddField>
          <div className="text">
            <span className="icon" />
            <span className="name">Hồ sơ tốt:</span>
            <span>Cần {jobseeker.missing_fields} mục</span>
          </div>
          <Progressbar percentage={jobseeker.complete_percentage} />
        </WarningAddField>
      );
    } else {
      return <></>;
    }
  }

  if (jobseeker.process_state === Constant.reviewStatus.rejected) {
    return (
      <ReviewStatus
        icon="/icons/jobseeker-rejected.svg"
        bgrColor="#E11D31"
        title="Hồ sơ vi phạm"
        color="#fff"
      />
    );
  }

  return <SatisfiedStatus jobseeker={jobseeker} />;
};

const WarningAddField = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 4px 8px;
  border-radius: 16px;
  background-color: #fcff8f;

  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #000;

  .text {
    display: flex;
    gap: 4px;
    align-items: center;

    .icon {
      width: 16px;
      height: 16px;
      background: url('/icons/badge-black.svg') center no-repeat;
    }

    .name {
      color: #000;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
    }
  }
`;

export const CardTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 12px 8px 12px;

  .title {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
  }

  .view-button {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: url('/icons/personal/arrow-button.svg') center no-repeat;
  }
`;

export const RowItem = styled.span`
  display: flex;
  gap: 4px;
  white-space: nowrap;
  width: 100%;

  span.title {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #717171;

    text-overflow: ellipsis;
    overflow: hidden;
  }
`;

export const CardInfoWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 0 12px 8px 12px;

  > img {
    border-radius: 50%;
  }
`;

export const CardInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .title {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000;
  }
`;

export const CardJobTypes = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  > span {
    font-size: 12px;
    line-height: 150%;
    color: #64646d;

    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;

    &.update {
      color: #bf1d28;
      display: flex;
      align-items: center;
      .icon {
        background: url(/icons/16/lineal-error.svg) center center no-repeat;
        width: 20px;
        height: 20px;
        position: relative;
        margin-left: 4px;
      }
      .error {
        > img {
          position: relative;
          top: 4px;
          padding-right: 2px;
        }
      }
    }
  }
`;

export const UpdateField = styled.div`
  overflow: hidden;
  color: #bf1d28;
  text-overflow: ellipsis;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px;
  align-items: center;
  padding: 0 12px 6px;
  display: flex;
  .icon {
    background: url(/icons/16/lineal-error.svg) center center no-repeat;
    width: 20px;
    height: 20px;
    position: relative;
    margin-left: 4px;
  }
`;

export const AutoApplyJobWrapper = styled.div`
  display: flex;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: #fbfbfd;
  border-top: 1px solid #ecedef;
  position: relative;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
`;

export const AutoApplyTitle = styled.div`
  display: flex;
  gap: 4px;
  align-items: flex-start;
  cursor: pointer;

  .title {
    font-size: 12px;
    line-height: 150%;
    color: #000000;
    margin-top: 3px;
  }
  .sub-title {
    font-size: 10px;
    line-height: 150%;
    color: #64646d;
  }
`;
