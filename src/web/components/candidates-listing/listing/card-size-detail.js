import { FavoriteCandidateIcon } from '@/components/common';
import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import {
  getCandidateCoverLetter,
  getCandidateLocationDetail,
  getCandidatesLocation,
  getCandidateStatus,
  getCoverBackgroundColor,
  toVnDate
} from '@/utils/common';
import styled, { css } from 'styled-components';

const StyledFontSize = css`
  font-size: 13px;
  line-height: 20px;
  color: #64646d;
  font-weight: 400;
`;

const CandidateCardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  padding: 16px;
  border: solid 1px #ecedef;
  border-radius: 8px;
  position: relative;
  cursor: pointer;
  &.active {
    border: solid 2px #078959;
    border-left-width: 2px;
    &:hover {
      box-shadow: none;
      cursor: default;
    }
  }
  &:hover {
    box-shadow: 1px 6px 6px 0px rgba(0, 0, 1, 0.1);
  }
`;

const Cover = styled.div`
  flex: none;
  width: 140px;
  height: 140px;
  position: relative;
  border-radius: 50%;
  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
    border-radius: 50%;
  }

  width: 80px;
  height: 80px;
  position: absolute;
  img {
    border-radius: 4px;
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  overflow: hidden;
  grid-row-start: 1;
`;

const CandidateNameWrapper = styled.div`
  display: flex;
  justify-content: space-between;

  span.full-name {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;

    width: 100%;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 1;
    }
  }

  span.age {
    margin-left: 8px;
    color: #000;
    font-size: 13px;
    font-weight: 400;
    line-height: 19.5px;
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 5;
`;

const LocationAndUpdatedWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  span {
    ${StyledFontSize}
  }
  max-width: 56%;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  overflow-wrap: break-word;
`;

const JobName = styled.div`
  display: flex;
  gap: 4px;

  ${props =>
    props?.isOpenDetail &&
    css`
      ${device.up.lg`
     max-width: 50%;
  `}
    `}

  .icon {
    min-width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .title {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    ${StyledFontSize}
  }
`;

const DesktopWrapper = styled.div`
  display: grid;
  gap: 8px;
  grid-template-columns: 100%;

  .top {
    gap: 8px;
    display: flex;
    flex-direction: column;
    padding-left: 88px;
  }
`;

const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  background: #5e89d1;
  bottom: 4px;
  gap: 4px;
  padding: 3px 13px;
  left: 6px;
  span {
    font-size: 10px;
    line-height: 15px;
    color: #fff;
  }
`;

const JobStatus = styled.div`
  height: 22px;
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
    ${StyledFontSize}
    font-size: 12px;
    color: ${props => props.color};
  }
`;

const AvatarBackground = styled.div`
  background-color: ${props => props.bgColor};
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  span {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    color: #ffffff;
  }
`;

const JobStatusContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;
const JobExperienceContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const SkillContent = styled.div`
  margin-top: 4px;
  display: flex;
  .skills-content {
    display: flex;
    background-color: #f4f3f6;
    border-radius: 8px;
    padding: 8px;
    span {
      ${StyledFontSize}
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      overflow-wrap: break-word;
    }
  }
`;

const RightArrowSelected = styled.span`
  position: absolute;
  right: -10px;
  top: calc(50% - 10px);
  width: 0px;
  height: 0px;
  border-top: 10px solid transparent;
  border-left: 10px solid #078959;
  border-bottom: 10px solid transparent;
`;

const UpdatedAndLocation = ({ updated, citiesConfig, locations }) => {
  let locationName = '';
  if (locations?.length > 0) {
    const locationsDistrict = getCandidateLocationDetail(
      locations,
      citiesConfig
    );
    const locationsCity = getCandidatesLocation(locations, citiesConfig);
    if (locations.length == 1) {
      locationName = locationsCity;
    } else {
      locationName = `${locationsDistrict.join(' / ')} (${locationsCity})`;
    }
  }
  return (
    <LocationAndUpdatedWrapper>
      <Item>
        <span>Khu vực: </span>
        <span>{locationName}</span>
      </Item>

      {updated && (
        <Item>
          <span>Cập nhật: </span>
          <span>{toVnDate(updated)}</span>
        </Item>
      )}
    </LocationAndUpdatedWrapper>
  );
};
export const CardSizeDetail = ({
  item,
  jobConfig,
  openDetail,
  selected,
  citiesConfig,
  isOpenDetail
}) => {
  const getJobName = id => jobConfig.job_types?.find(ele => ele.id == id)?.name;
  const jobsName = item.job_types?.map(i => getJobName(i)).join(', ');
  const getExperiences = id =>
    jobConfig.experience?.find(ele => ele.id == id)?.name;
  const candidateStatus = getCandidateStatus(item.is_ready);

  const bgColor = getCoverBackgroundColor(item.user_id);

  return (
    <CandidateCardWrapper className={selected ? 'active' : ''}>
      {selected && <RightArrowSelected />}

      <DesktopWrapper>
        <Cover>
          {item.avatar ? (
            <img className="avatar" src={item.avatar} alt="avatar" />
          ) : (
            <AvatarBackground bgColor={bgColor}>
              <span>{getCandidateCoverLetter(item.full_name)}</span>
            </AvatarBackground>
          )}
        </Cover>

        <Content>
          <div className="top">
            <CandidateNameWrapper>
              <span className="full-name" onClick={() => openDetail(item)}>
                {item.full_name}
                {item.age > 0 && <span className="age">({item.age} tuổi)</span>}
              </span>

              <FavoriteIconWrapper>
                <FavoriteCandidateIcon id={item.user_id} />
              </FavoriteIconWrapper>
            </CandidateNameWrapper>

            <JobStatusContent>
              {item.is_satisfied && (
                <GoodCandidateBadge>
                  <img
                    src="/icons/good-candidate.svg"
                    width={16}
                    height={16}
                    alt=""
                  />
                  <span>Hồ sơ tốt</span>
                </GoodCandidateBadge>
              )}

              {item.is_ready && (
                <JobStatus
                  icon={candidateStatus.icon}
                  color={candidateStatus.color}
                >
                  <span className="icon" />
                  <span className="name">{candidateStatus.name}</span>
                </JobStatus>
              )}
            </JobStatusContent>

            <JobExperienceContent>
              <JobName icon="/icons/20/job-type-gray.svg">
                <span className="icon" />
                <span className="title">{jobsName}</span>
              </JobName>

              <JobName icon="/icons/20/clock-fill-gray.svg">
                <span className="icon" />
                <span className="title">
                  {item.experience !== Constant.syscodes.noExperienceId
                    ? `${getExperiences(item.experience)} kinh nghiệm`
                    : getExperiences(item.experience)}
                </span>
              </JobName>
            </JobExperienceContent>
          </div>

          <UpdatedAndLocation
            updated={item.changed_at}
            citiesConfig={citiesConfig}
            locations={item.locations}
          />
          <SkillContent>
            <div className="skills-content">
              <span>
                {item?.skills ? item.skills : `Tôi muốn tìm việc ${jobsName}`}
              </span>
            </div>
          </SkillContent>
        </Content>
      </DesktopWrapper>
    </CandidateCardWrapper>
  );
};
