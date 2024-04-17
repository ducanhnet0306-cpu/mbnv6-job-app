import { FavoriteClassifiedIcon } from '@/components/common';
import { getCoverBackgroundColor } from '@/utils/common';
import { useState } from 'react';
import styled from 'styled-components';

const ItemWrapper = styled.div`
  position: relative;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 375px;
  box-shadow: 0px 4px 8px 0px #00000029;
`;

const SpecialBadge = styled.div`
  position: absolute;
  left: 0;
  bottom: 12px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px 12px;
  width: 92px;
  height: 22px;
  background-image: url('/images/listing-special-bg-mobile.png');
  background-repeat: no-repeat;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 14px;
    color: #fff;
  }
`;

const CoverContainer = styled.div`
  width: 100%;
  height: 184px;
  flex: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const DefaultCoverWrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 16px;
  background-color: ${props => props.bgColor};
  color: #fff;
  display: flex;
  flex-direction: column;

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
`;

const DefaultCover = ({ item, jobConfig, bgColor }) => {
  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id =>
    jobConfig?.job_types?.find(i => i.id === id)?.name || '';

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

const Description = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
  padding: 0 12px;
`;

const Company = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  font-family: system-ui;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #212325;
  height: 36px;

  img {
    border: solid 1px #ecedef;
    border-radius: 50%;
  }

  span {
    overflow: hidden;
    white-space: nowrap;
    max-width: 332px;
    text-overflow: ellipsis;
  }
`;

const Title = styled.h2`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #000;

  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  &::after {
    position: absolute;
    z-index: 10;
    content: '';
    inset: -1px;
  }
`;

const Salary = styled.span`
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;

  color: #bf1d28;
`;

const ExtraWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const LocationAndTimeItem = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;
  max-width: 30%;

  &.location {
    max-width: 50%;
  }

  .title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
    color: var(--gray70);
  }
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 20;
  margin-left: auto;
`;

export const SpecialJobItemMobile = ({ item, jobConfig, onClick }) => {
  return (
    <ItemWrapper>
      <SpecialBadge>
        <span>Nổi bật</span>
        <img src="/icons/special-job.svg" width={18} height={18} alt="" />
      </SpecialBadge>

      <CoverContainer>
        {item.covers?.length > 0 ? (
          <img src={item.covers[0]} alt={item.title} />
        ) : (
          <DefaultCover
            item={item}
            jobConfig={jobConfig}
            bgColor={getCoverBackgroundColor(item.id)}
          />
        )}
      </CoverContainer>

      <Description>
        <Company>
          {item.company_name ? (
            <>
              {item.company_image && (
                <img
                  src={item.company_image}
                  alt="Company avatar"
                  width={34}
                  height={34}
                />
              )}
              <span>{item.company_name}</span>
            </>
          ) : (
            <span>Nhà tuyển dụng cá nhân</span>
          )}
        </Company>

        <Title onClick={() => onClick(item)}>{item.title}</Title>

        <Salary>{item.price_display}</Salary>

        <ExtraWrapper>
          <LocationAndTimeItem className="location">
            <img src="/icons/location.svg" width={16} height={16} alt="" />
            <div className="title">{item.location}</div>
          </LocationAndTimeItem>

          <LocationAndTimeItem>
            <img src="/icons/clock.svg" width={16} height={16} alt="" />{' '}
            <div className="title">{item.publish_display}</div>
          </LocationAndTimeItem>

          <FavoriteIconWrapper>
            <FavoriteClassifiedIcon id={item.id} />
          </FavoriteIconWrapper>
        </ExtraWrapper>
      </Description>
    </ItemWrapper>
  );
};
