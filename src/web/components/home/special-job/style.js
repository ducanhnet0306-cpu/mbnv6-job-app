import {
  FavoriteClassifiedIcon,
  PartnerBadgeWrapper
} from '@/components/common';
import { Constant } from '@/resources';
import { device, size } from '@/styles/break-points';
import Link from 'next/link';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import styled, { css } from 'styled-components';

export const SpecialJobContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

export const SpecialJobTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background:
    linear-gradient(90deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.03) 100%),
    url(/images/special-job-bg.png) center center no-repeat;
  background-size: cover;
  border-top-right-radius: 16px;
  border-top-left-radius: 16px;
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
  gap: 8px;
  padding: 14px 24px;

  .title {
    font-size: 24px;
    font-weight: 700;
    line-height: 27.6px;
    color: #fbfbfd;

    ${device.down.md`
      font-size: 18px;
      line-height: 20.7px;
    `}
  }

  ${device.down.md`
      padding: 12px 12px;
  `}
`;

export const IconSpecialJob = styled.img`
  width: 48px;
  height: 48px;

  ${device.down.md`
    width: 24px;
    height: 24px;
  `}
`;

export const SpecialJobList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  background-color: #ffffff;
  padding: 24px;
  border-top-right-radius: 12px;
  border-top-left-radius: 12px;
  margin-top: -8px;
  ${device.down.lg`
    gap: 16px;
    padding: 24px 16px;
    border-top-right-radius: 0px;
    border-top-left-radius: 0px;
    grid-template-columns: repeat(1, 1fr);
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
  border-radius: 8px;
  border: solid 1px #dadcdf;
  position: relative;
  transition: all 0.25s ease-out;

  &.up-lg-only {
    ${device.down.lg`
      display: none !important;
  `};
  }

  ${device.up.lg`
    &:hover {
      box-shadow: 0px 6px 6px 0px #00537D1A;
    }
  `}

  ${device.down.lg`
    width: 100%;
  `}
`;

const SpecialBadge = styled.span`
  position: absolute;
  z-index: 10;
  bottom: 0px;
  right: 0px;
  width: 111px;
  height: 42px;
  display: flex;
  gap: 4px;
  align-items: center;
  justify-content: center;
  padding: 16px 0 0 12px;
  background: url('/images/special-home-bg-v2.png') center center no-repeat;
  border-bottom-right-radius: 8px;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 20px;
    color: #ffffff;
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 5;
`;

const Content = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  ${device.down.md`
    gap: 8px;
  `}
`;

const JobTitle = styled.div`
  display: -webkit-box;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  overflow-wrap: break-word;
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
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;

    a::after {
      inset: 0; 
    }
  `}
`;

const Salary = styled.span`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  color: #bf1d28;

  ${device.down.md`
    font-size: 14px;
    line-height: 21px;
  `}
`;

const TimeAndLocationWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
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
    font-size: 14px;
    line-height: 21px;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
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
    font-size: 14px;
    line-height: 21px;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }
`;

const SubInfoWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const JobInfoWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

const JobInfoLogo = styled.img`
  width: 88px;
  height: 88px;
  flex: none;

  border: 1px solid #ecedef;
  border-radius: 4px;
  padding: 4px;

  ${device.down.md`
    width: 64px;
    height: 64px;
  `}
`;

const JobInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: calc(100% - 96px);

  .company-name {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    overflow-wrap: break-word;
    font-size: 14px;
    line-height: 21px;
    color: #64646d;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }

  ${device.down.md`
    width: calc(100% - 72px);
    gap: 4px;
  `}
`;

const InfoBusiness = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: flex-start;
  .label-partner {
    display: flex;
    align-items: center;
    width: 72px;
    min-width: 72px;
    height: 24px;
    padding: 3px 16px;
    background-color: #f26622;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    border-radius: 5.5px;

    ${device.down.md`
      width: 57px;
      min-width: 57px;
      padding: 0 8px;
      height: 18px;
    `}
  }
`;

export const SpecialJobItem = ({
  item = {},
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

  const defaultLogo = '/images/post/default-logo-business.png';

  return (
    <JobCardWrapper
      ref={ref}
      onClick={() => onTrackingGA(item, Constant.ga.post_list_name.special)}
      className={item.pcOnly ? 'up-lg-only' : ''}
    >
      <SpecialBadge>
        <img src="/icons/special-job.svg" width={16} height={16} alt="" />
        <span>Top Ads</span>
      </SpecialBadge>

      <Content>
        <JobInfoWrapper>
          <JobInfoLogo src={item.org?.logo || defaultLogo} alt="" />

          <JobInfo>
            <JobTitle>
              <Link href={item.url}>
                <span>{item.title}</span>
              </Link>
            </JobTitle>
            <PartnerBadgeWrapper isVerifiedPartner={item?.is_partner}>
              <span className="company-name">{item.org?.name}</span>
            </PartnerBadgeWrapper>
          </JobInfo>
        </JobInfoWrapper>

        <Salary>{item.price_display}</Salary>

        <SubInfoWrapper>
          <TimeAndLocationWrapper>
            <LocationItem>
              <img
                src="/icons/16/location-black.svg"
                width={16}
                height={16}
                alt="location"
              />
              <span>{item.location}</span>
            </LocationItem>

            <TimeItem>
              <img
                src="/icons/16/clock-black.svg"
                width={16}
                height={16}
                alt="clock"
              />
              <span>{item.publish_display}</span>
            </TimeItem>
          </TimeAndLocationWrapper>

          {/* <FavoriteIconWrapper>
            <FavoriteClassifiedIcon id={item.id} />
          </FavoriteIconWrapper> */}
        </SubInfoWrapper>
      </Content>
    </JobCardWrapper>
  );
};

SpecialJobItem.defaultProps = {
  onTrackingGA: () => void 0
};
