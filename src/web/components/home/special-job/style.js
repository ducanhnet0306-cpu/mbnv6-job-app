import { FavoriteClassifiedIcon } from '@/components/common';
import { Constant } from '@/resources';
import { device, size } from '@/styles/break-points';
import { getCoverBackgroundColor } from '@/utils/common';
import Link from 'next/link';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { css, styled } from 'styled-components';

export const SpecialJobWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0 auto;
  position: relative;
  background-color: #ffffff;

  ${device.up.lg`
    max-width: 100vw;
  `};

  ${device.down.lg`
    padding: 0 16px;
    border-radius: 0;
  `}
`;

export const SpecialJobContentWrapper = styled.div`
  margin: 40px 0;
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${device.down.md`
    margin: 24px 0;
  `}
`;

export const SpecialJobTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;

  .sub-title {
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    color: #000;
  }

  ${device.down.lg`
    .sub-title {
      font-size: 14px;
      line-height: 21px;
    }
  `}
`;

export const SpecialJobTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  .title {
    font-size: 32px;
    font-weight: 700;
    line-height: 37px;
    text-align: left;
    color: #043c9a;

    ${device.down.md`
      font-size: 24px;
      line-height: 32px;
    `}
  }
`;

export const SpecialJobList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 24px;
  ${device.down.lg`
    column-gap: 8px;
  `};
`;

const disableButton = css`
  background-color: var(--bg-disabled);
  color: var(--text-disabled);
  cursor: not-allowed;
`;

export const SpecialJobViewMore = styled.button`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  width: 250px;
  height: 40px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: var(--default);
  color: #fff;
  align-self: center;

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;

  ${props => props.disabled && disableButton};
`;

const JobCardWrapper = styled.div`
  width: calc(33.33333% - 16px);
  height: 389px;
  border-radius: 8px;
  border: solid 1px #ecedef;
  position: relative;
  box-shadow: 0px 1px 8px 0px #00000029;
  transition: all 0.25s ease-out;

  &.up-lg-only {
    ${device.down.lg`
      display: none !important;
  `};
  }

  ${device.up.lg`
    &:hover {
      box-shadow: 0px 1px 8px 0px #262de629;
    }
  `}

  ${device.down.lg`
    height: 371px;
    width: 100%;
    border: none;
  `}
`;

const SpecialBadge = styled.span`
  position: absolute;
  z-index: 10;
  bottom: 12px;
  left: 0px;
  width: 92px;
  height: 22px;
  padding: 0 6px;
  display: flex;
  gap: 2px;
  align-items: center;
  background-image: url('/images/special-home-bg.png');
  background-repeat: no-repeat;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 14px;
    color: #fff;
    margin-left: 8px;
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 5;
`;

const CoverContainer = styled.div`
  position: relative;
  width: 100%;
  height: 204px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-top-right-radius: 8px;
    border-top-left-radius: 8px;
  }

  div {
    border-top-right-radius: 8px;
    border-top-left-radius: 8px;
  }

  ${device.down.lg`
    height: 185px;
  `}
`;

const Content = styled.div`
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const JobTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: all 0.25s ease-out;

  a::after {
    content: '';
    position: absolute;
    inset: -1px; // border 1px.
    z-index: 3;
  }

  ${device.up.lg`
    :hover {
      color: #084ab9;
    }
  `}

  ${device.down.lg`
    a::after {
      inset: 0; 
    }
  `}
`;

const JobCompany = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;

  img {
    border-radius: 4px;
    border: 1px solid #ecedef;
  }

  span {
    font-family: system-ui;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    color: #212325;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    width: max-content;
  }
`;

const Salary = styled.span`
  font-size: 16px;
  line-height: 24px;
  color: #bf1d28;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const TimeAndLocationWrapper = styled.div`
  display: flex;
  gap: 16px;
  white-space: nowrap;
  overflow: hidden;
`;

const LocationItem = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;

  .icon {
    flex: 0 0 16px;
  }

  span {
    overflow: hidden;
    font-size: 13px;
    line-height: 19.5px;
    text-overflow: ellipsis;
    width: 175px;
  }
`;

const TimeItem = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;

  .icon {
    flex: 0 0 16px;
  }

  span {
    font-size: 13px;
    line-height: 19.5px;
  }
`;

const DefaultCoverWrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 16px 24px;
  background-color: ${props => props.bgColor};
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 2px;

  .job-types {
    font-size: 24px;
    font-weight: 700;
    line-height: 32px;
  }

  .company {
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
  }

  .salary {
    margin-top: auto;
    font-size: 28px;
    font-weight: 700;
    line-height: 32px;
  }

  @media (max-width: ${size.lg}px) {
    padding: 16px;

    .job-types {
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }

    .company {
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
    }

    .salary {
      margin-top: auto;
      font-size: 20px;
      font-weight: 700;
      line-height: 30px;
    }
  }
`;

const SubInfoWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const DefaultCover = ({ item, jobConfig }) => {
  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id =>
    jobConfig?.job_types?.find(i => i.id === id)?.name || '';

  const bgColor = getCoverBackgroundColor(item.id);

  return (
    <DefaultCoverWrapper bgColor={bgColor}>
      <span className="job-types">{getJobNames(item.job_types)}</span>
      {item.company_name && (
        <span className="company">{item.company_name}</span>
      )}
      <span className="salary">{item.price_display}</span>
    </DefaultCoverWrapper>
  );
};

export const SpecialJobItem = ({
  item,
  onTrackingGA,
  jobConfig,
  trackingIds
}) => {
  const { ref, inView } = useInView({
    threshold: 0,
    fallbackInView: true
  });

  useEffect(() => {
    if (inView && !item.tracked) {
      item.tracked = true;
      trackingIds.push(item.id);
    }
  }, [inView]);

  return (
    <JobCardWrapper
      ref={ref}
      onClick={() => onTrackingGA(item, Constant.ga.post_list_name.special)}
      className={item.pcOnly ? 'up-lg-only' : ''}
    >
      <SpecialBadge>
        <span>Top Ads</span>
        <img src="/icons/special-job.svg" width={16} height={16} alt="" />
      </SpecialBadge>

      <CoverContainer>
        {item.covers?.length > 0 ? (
          <img src={item.covers[0]} alt={item.title} />
        ) : (
          <DefaultCover item={item} jobConfig={jobConfig} />
        )}
      </CoverContainer>

      <Content>
        <JobCompany>
          {item.company_name ? (
            <>
              {item.company_image && (
                <img src={item.company_image} width={32} height={32} alt="" />
              )}

              <span>{item.company_name}</span>
            </>
          ) : (
            <span>Nhà tuyển dụng cá nhân</span>
          )}
        </JobCompany>

        <JobTitle>
          <Link href={item.url}>
            <span>{item.title}</span>
          </Link>
        </JobTitle>

        <Salary>{item.price_display}</Salary>

        <SubInfoWrapper>
          <TimeAndLocationWrapper>
            <LocationItem>
              <img
                src="/icons/location.svg"
                width={16}
                height={16}
                alt="location"
              />
              <span>{item.location}</span>
            </LocationItem>

            <TimeItem>
              <img src="/icons/clock.svg" width={16} height={16} alt="clock" />
              <span>{item.publish_display}</span>
            </TimeItem>
          </TimeAndLocationWrapper>

          <FavoriteIconWrapper>
            <FavoriteClassifiedIcon id={item.id} />
          </FavoriteIconWrapper>
        </SubInfoWrapper>
      </Content>
    </JobCardWrapper>
  );
};

SpecialJobItem.defaultProps = {
  onTrackingGA: () => void 0
};
