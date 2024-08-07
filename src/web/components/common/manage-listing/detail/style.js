import { Badge } from '@/components/dashboard/candidates/style';
import { GoodCandidateBadge } from '@/components/dashboard/candidates/views/style';
import { device } from '@/styles/break-points';
import {
  getCandidatesLocation,
  getCoverBackgroundColor,
  numberWithDots,
  toVnDate
} from '@/utils/common';
import styled, { css } from 'styled-components';
import { LineGrey } from '../../jobseeker/style';
import { RowItem } from '@/components/jobseeker-box/style';
import { WrapperNotFound } from '../style';
import { ManageListingNotFound } from '../list/style';
import { Button, ButtonVariant } from '../../form';
import { FavoriteWrapper } from '../../favorite-icon/style';
import { Fragment, useMemo, useRef, useState } from 'react';
import { useOnClickOutside } from '@/hooks/use-click-outside';

const status = [
  {
    id: 1,
    code: 'new',
    name: 'Mới',
    bgr: '#bf1d28'
  },
  {
    id: 2,
    code: 'wait',
    name: 'Chờ liên hệ',
    bgr: '#4644AF'
  },
  {
    id: 3,
    code: 'contact',
    name: 'Đã liên hệ',
    bgr: '#078959'
  },
  {
    id: 4,
    code: 'nomatch',
    name: 'Không phù hợp',
    bgr: '#BF1D28'
  }
];

let statusArray = [...status];
statusArray.shift();

export const FlexRow = styled.div`
  display: flex;
`;

export const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const FullName = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 21px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &::after {
    position: absolute;
    content: '';
    inset: 0;
  }
`;

export const ManageListingDetailContainer = styled(FlexColumn)`
  gap: 16px;

  ${device.up.lg`
    min-width: var(--employer-container-width);
  `}

  ${device.down.md`
    gap: 8px;
  `}
`;

export const ManageListingDetailInfo = styled(FlexColumn)`
  gap: 16px;
  background-color: #fff;
  border-radius: 4px;
  padding: 16px 24px;
`;

export const ButtonBack = styled(FlexRow)`
  align-items: center;
  gap: 8px;
  justify-content: center;
  height: 40px;
  width: 123px;
  background: #ecedef;
  border: 1px solid #ffffff;
  cursor: pointer;
  border-radius: 8px;

  span {
    font-family: Arial;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }
`;

export const Info = styled(FlexRow)`
  gap: 16px;
  flex-direction: column;
`;

export const ButtonsAction = styled(FlexRow)`
  gap: 8px;
  align-items: end;
  justify-content: flex-end;
  width: 50%;
`;

export const ManageListingDetailPerformance = styled(FlexRow)`
  gap: 16px;

  ${device.down.md`
    flex-direction: column;
    gap: 8px;
  `}
`;

export const ManageListingDetailPosition = styled(FlexColumn)`
  gap: 37px;
  width: 50%;
  background: #fff;
  border-radius: 4px;
  padding: 16px 24px;

  ${device.down.md`
    width: 100%;
    padding: 16px;
  `}
`;

export const ManageListingDetailApplied = styled(FlexColumn)`
  gap: 12px;
  width: 50%;
  background: #fff;
  border-radius: 4px;
  padding: 16px 24px;

  ${device.down.md`
  width: 100%;
  padding: 16px;
`}
`;

export const AppliedActionTitle = styled.div`
  font-family: Arial;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
`;

export const ButtonsActionMobile = styled.div`
  display: flex;
  gap: 4px;
  position: sticky;
  justify-content: flex-end;
  bottom: 0;
  background-color: #fff;
  padding: 12px 16px 24px 16px;
  border-top: 1px solid #ebebf0;
  width: 100vw;
  /* z-index: 3; */
`;

export const ManageListingDetailCandidates = styled.div`
  background-color: #fff;
  display: flex;
  flex-direction: column;
  padding: 16px 24px;
  border-radius: 4px;
  gap: 16px;

  ${device.down.md`
    padding: 16px;
  `}
`;

export const TabsWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

export const TabsTitle = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  border-bottom: 2px solid #b1b3b5;
  cursor: pointer;

  span {
    font-family: Arial;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: #b1b3b5;
  }

  &.active {
    border-bottom: 2px solid #000000;

    span {
      color: #000000;
    }
  }
`;

export const CandidatesTabsWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--state-white);
  border-radius: 4px;
  ${device.up.lg`
    height: auto;
  `}

  ${device.down.md`
    padding: 0;
    gap: 16px;
  `}
`;

export const TitleCandidatesTabsWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 16px;
  padding: 18.5px 16px;
  background-color: #f4f3f6;

  ${device.down.lg`
    display: none;
  `}
`;

export const TitleCandidatesTabs = styled.div`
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

  &.info {
    max-width: 200px;
  }

  &.job-types {
    max-width: 220px;
  }

  &.status {
    max-width: 148px;
  }
`;

const CandidatesListWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid #ecedef;
  border-left: 1px solid #ecedef;
  border-right: 1px solid #ecedef;
  cursor: pointer;

  ${device.down.md`
    flex-direction: column;
    gap: 8px;
    padding: 8px;
    border: 1px solid #ecedef;
  `}
`;

export const CandidatesInfoWrapper = styled.div`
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

  ${({ mobile }) =>
    mobile &&
    css`
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
    `}
`;

export const AvatarBackground = styled.div`
  background-color: ${props => props.bgColor};
  width: 100%;
  height: 100%;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;

  span {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    color: #ffffff;
  }

  ${({ mobile }) =>
    mobile &&
    css`
      width: 80px;
    `}
`;

export const CandidateInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: calc(100% - 80px);
  flex: 1;
  gap: 6px;

  ${device.down.lg`
    width: calc(100% - 80px - 8px);
  `}

  ${({ mobile }) =>
    !mobile &&
    css`
      justify-content: flex-start;
    `}
`;

const JobTypes = styled.div`
  display: flex;
  gap: 4px;
  width: 100%;
  max-width: 220px;

  ${device.down.md`
    width: 100%;
    max-width: 100%;
  `}

  .icon {
    height: 20px;
    width: 16px;
    background: url('/icons/job-icon-grey.svg') center no-repeat;
  }

  .title {
    display: -webkit-box;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;

    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: ${props => props.line};
    -webkit-box-orient: vertical;

    width: 206px;
    height: ${props => props.height}px;

    ${device.down.md`
      font-family: Arial;
      font-size: 13px;
      line-height: 19.5px;
    `}
  }
`;

const ContractWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  max-width: 200px;

  ${device.down.lg`
    width: 100%;
  `}
`;

const ContractItem = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;

  .content {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }

  .email {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
    text-decoration: underline;
  }
`;

const StatusCandidates = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 8px;
  border: 1px solid ${props => props.bgr};
  cursor: pointer;
  width: 142px;
  max-width: 148px;
  border-radius: 8px;
  height: fit-content;
  /* z-index: 2; */

  ${device.down.lg`
    width: 100%;
  `}
`;

const StatusListWrapper = styled.div`
  position: absolute;
  top: 32px;
  left: 0;
  height: auto;
  width: 100%;
  background-color: #ffffff;
  border-radius: 8px;
  border: 1px solid #dadcdf;
  display: flex;
  flex-direction: column;
  z-index: 3;
`;

const StatusList = styled.div`
  padding: 4px 8px;

  font-family: Arial;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;

  &:last-child {
    padding-bottom: 8px;
  }

  &:first-child {
    padding-top: 8px;
  }
`;

const StatusItemWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .circle {
    width: 12px;
    height: 12px;
    background-color: ${props => props.bgr};
    border-radius: 50%;
  }

  .content {
    color: ${props => props.bgr};
    font-family: Arial;
    font-size: 13px;
    line-height: 20px;
  }
`;

const StatusItem = ({ item }) => {
  return (
    <>
      <StatusItemWrapper bgr={item.bgr}>
        <span className="circle"></span>
        <span className="content">{item.name}</span>
      </StatusItemWrapper>

      <img src="/icons/chevron-down.svg" alt="" width={16} height={16} />
    </>
  );
};

const DateWrapper = styled.div`
  display: flex;
  gap: 32px;
`;

const LocationItem = styled.div`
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

export const ViewJob = styled.div`
  display: flex;
  gap: 32px;

  span {
    width: auto;
  }
`;
const CandidatesSuggestsWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid #ecedef;
  border-left: 1px solid #ecedef;
  border-right: 1px solid #ecedef;
  cursor: pointer;
  flex-wrap: wrap;

  :nth-of-type(3) {
    width: 200px;
  }

  ${device.up.lg`
    :nth-of-type(4) {
      width: 148px;
    }
  `}

  ${device.down.md`
    flex-direction: column;
    gap: 8px;
    padding: 8px;
    border: 1px solid #ecedef;
  `}

  ${({ mobile }) =>
    mobile &&
    css`
      > :nth-of-type(2) {
        padding-left: 87px;
      }
    `}
`;

const ContentLevel = styled.div`
  width: 100%;
  font-size: 14px;
`;

export const InfoTop = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  button {
    background-color: transparent;
  }
  > button {
    z-index: 2;
  }
`;

const StatusWrapper = styled.div`
  position: relative;
`;

const RenderDate = ({ item, location, isFillIcon = true }) => {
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

const JobTypesCandidates = ({ item, getJobNames, line, height }) => {
  return (
    <JobTypes line={line} height={height}>
      <span className="icon"></span>
      <span className="title">{getJobNames(item.job_types)}</span>
    </JobTypes>
  );
};

export const CandidatesListMobile = ({
  item,
  citiesConfig,
  jobConfig,
  self,
  updateStatus,
  setIsOpenPopup,
  setCandidateId
}) => {
  const name = item.full_name.trim().split(' ');
  const firstLetter = name[name.length - 1].charAt(0);
  const bgColor = getCoverBackgroundColor(item.user_id);

  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id => jobConfig.job_types.find(i => i.id === id)?.name;

  const ref = useRef();

  const [isOpenStatusOptions, setIsOpenStatusOptions] = useState(false);

  useOnClickOutside(ref, () => {
    if (isOpenStatusOptions) {
      setIsOpenStatusOptions(false);
    }
  });

  const handleOpenOptions = setOpen => {
    setOpen(!isOpenStatusOptions);
  };

  const handleOpenDetail = () => {
    setCandidateId(item.id);
    setIsOpenPopup(true);
  };

  return (
    <CandidatesListWrapper key={item.id}>
      <CandidatesInfoWrapper>
        <ImageWrapper>
          {item.avatar ? (
            <img className="avatar" src={item.avatar} alt="avatar" />
          ) : (
            <AvatarBackground bgColor={bgColor}>
              <span>{firstLetter.toUpperCase()}</span>
            </AvatarBackground>
          )}

          {item?.is_satisfied && (
            <GoodCandidateBadge>
              <img src="/icons/good-candidate.svg" alt="" />
              <span className="name">Hồ sơ tốt</span>
            </GoodCandidateBadge>
          )}
        </ImageWrapper>

        <CandidateInfo>
          <FullName onClick={handleOpenDetail}>{item.full_name}</FullName>
          <Badge item={item} />
          <RenderDate
            item={item}
            location={getCandidatesLocation(item.locations, citiesConfig)}
          />
          <JobTypesCandidates
            item={item}
            getJobNames={getJobNames}
            line={2}
            height={40}
          />
        </CandidateInfo>
      </CandidatesInfoWrapper>

      <LineGrey height="1px" />

      <StatusCandidates
        bgr={status.find(e => e.id === item.status_id)?.bgr}
        onClick={() => handleOpenOptions(setIsOpenStatusOptions)}
        ref={ref}
      >
        <StatusItem item={status.find(e => e.id === item.status_id)} />

        {isOpenStatusOptions && (
          <StatusListWrapper>
            {statusArray.map((status, index) => (
              <Fragment key={status.id}>
                <StatusList
                  onClick={() => updateStatus(status.id, self.id, item.id)}
                >
                  {status.name}
                </StatusList>

                {index !== statusArray.length - 1 && <LineGrey height="1px" />}
              </Fragment>
            ))}
          </StatusListWrapper>
        )}
      </StatusCandidates>
    </CandidatesListWrapper>
  );
};

export const CandidatesListPC = ({
  item,
  citiesConfig,
  jobConfig,
  self,
  updateStatus,
  setIsOpenPopup,
  setCandidateId
}) => {
  const name = item.full_name.trim().split(' ');
  const firstLetter = name[name.length - 1].charAt(0);
  const bgColor = getCoverBackgroundColor(item.user_id);

  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id => jobConfig.job_types.find(i => i.id === id)?.name;

  const ref = useRef();

  const [isOpenStatusOptions, setIsOpenStatusOptions] = useState(false);

  useOnClickOutside(ref, () => {
    if (isOpenStatusOptions) {
      setIsOpenStatusOptions(false);
    }
  });

  const handleOpenOptions = setOpen => {
    setOpen(!isOpenStatusOptions);
  };

  const handleOpenDetail = () => {
    setCandidateId(item.id);
    setIsOpenPopup(true);
  };

  return (
    <CandidatesListWrapper key={item.id}>
      <CandidatesInfoWrapper>
        <ImageWrapper>
          {item.avatar ? (
            <img className="avatar" src={item.avatar} alt="avatar" />
          ) : (
            <AvatarBackground bgColor={bgColor}>
              <span>{firstLetter.toUpperCase()}</span>
            </AvatarBackground>
          )}

          {item?.is_satisfied && (
            <GoodCandidateBadge>
              <img src="/icons/good-candidate.svg" alt="" />
              <span className="name">Hồ sơ tốt</span>
            </GoodCandidateBadge>
          )}
        </ImageWrapper>

        <CandidateInfo>
          <FullName onClick={handleOpenDetail}>{item.full_name}</FullName>
          <Badge item={item} />
          <RenderDate
            item={item}
            location={getCandidatesLocation(item.locations, citiesConfig)}
          />
        </CandidateInfo>
      </CandidatesInfoWrapper>

      <JobTypesCandidates
        item={item}
        getJobNames={getJobNames}
        line={3}
        height={63}
      />

      <ContractWrapper>
        {item.phone && (
          <ContractItem>
            <img src="/icons/phone-gray.svg" alt="phone" />
            <span className="content">{item.phone}</span>
          </ContractItem>
        )}

        {item.email && (
          <ContractItem>
            <img src="/icons/email-gray.svg" alt="email" />
            <span className="email">{item.email}</span>
          </ContractItem>
        )}
      </ContractWrapper>

      <StatusWrapper ref={ref}>
        <StatusCandidates
          bgr={status.find(e => e.id === item.status_id)?.bgr}
          onClick={() => handleOpenOptions(setIsOpenStatusOptions)}
        >
          <StatusItem item={status.find(e => e.id === item.status_id)} />
        </StatusCandidates>

        {isOpenStatusOptions && (
          <StatusListWrapper>
            {statusArray.map((status, index) => (
              <Fragment key={status.id}>
                <StatusList
                  onClick={() => updateStatus(status.id, self.id, item.id)}
                >
                  {status.name}
                </StatusList>

                {index !== statusArray.length - 1 && <LineGrey height="1px" />}
              </Fragment>
            ))}
          </StatusListWrapper>
        )}
      </StatusWrapper>
    </CandidatesListWrapper>
  );
};

export const CandidatesSuggestionItem = ({
  item,
  citiesConfig,
  jobConfig,
  index,
  isMobile,
  onHeart,
  heart,
  setCandidateSelected
}) => {
  const name = item.full_name.trim().split(' ');
  const firstLetter = name[name?.length - 1].charAt(0);
  const bgColor = getCoverBackgroundColor(item.user_id);

  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id => jobConfig.job_types.find(i => i.id === id)?.name;

  const education = id => jobConfig.education.find(i => i.id === id)?.name;
  const experience = id => jobConfig.experience.find(i => i.id === id)?.name;

  return (
    <CandidatesSuggestsWrapper
      key={item.id}
      mobile={isMobile}
      onClick={() => setCandidateSelected(item.user_id)}
    >
      <CandidatesInfoWrapper>
        <ImageWrapper mobile={isMobile}>
          {item.avatar ? (
            <img className="avatar" src={item.avatar} alt="avatar" />
          ) : (
            <AvatarBackground bgColor={bgColor} mobile={isMobile}>
              <span>{firstLetter.toUpperCase()}</span>
            </AvatarBackground>
          )}

          {item?.is_satisfied && (
            <GoodCandidateBadge>
              <img src="/icons/good-candidate.svg" alt="" />
              <span className="name">Hồ sơ tốt</span>
            </GoodCandidateBadge>
          )}
        </ImageWrapper>

        <CandidateInfo mobile={isMobile}>
          <InfoTop>
            <FullName>{item.full_name}</FullName>
            {/* <button onClick={onHeart}>
              <img
                src={
                  index === heart.index && heart?.isHeart
                    ? '/icons/heart-red.svg'
                    : '/icons/heart-outline.svg'
                }
                width="15px"
                height="16px"
                alt="favorite"
              />
            </button> */}
          </InfoTop>

          <Badge item={item} />

          <ViewJob>
            <DateItem isFillIcon={true}>
              <span className="icon"></span>
              <span className="title">{toVnDate(item?.changed_at)}</span>
            </DateItem>
            <RowItem>
              <img alt="" src="/icons/eye-fill.svg" width={16} height={16} />
              <span className="title">
                {numberWithDots(item.view || 0)} lượt xem
              </span>
            </RowItem>
          </ViewJob>

          {isMobile && (
            <JobTypesCandidates
              item={item}
              getJobNames={getJobNames}
              line={3}
              height={!isMobile ? 63 : 40}
            />
          )}
        </CandidateInfo>
      </CandidatesInfoWrapper>

      {!isMobile && (
        <JobTypesCandidates
          item={item}
          getJobNames={getJobNames}
          line={3}
          height={!isMobile ? 63 : 40}
        />
      )}
      {!isMobile && (
        <>
          <ContentLevel>{experience(item?.experience)}</ContentLevel>
          <ContentLevel>{education(item?.education)}</ContentLevel>
        </>
      )}
    </CandidatesSuggestsWrapper>
  );
};

export const ContentNotFound = ({ onClick, isMobile, isShowButton = true }) => {
  return (
    <>
      <WrapperNotFound isMobile={isMobile}>
        <ManageListingNotFound />

        {isShowButton && (
          <Button variant={ButtonVariant.outline} onClick={onClick}>
            <span>Tìm kiếm hồ sơ phù hợp</span>
          </Button>
        )}
      </WrapperNotFound>
    </>
  );
};
