import { FavoriteClassifiedIcon } from '@/components/common';
import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { css, styled } from 'styled-components';

export const SpecialJobWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0 auto;
  position: relative;
  border-radius: 32px;
  padding: 32px;
  background-image: linear-gradient(#3f7de4, #a3c3f8);
  box-shadow: -2px -2px 10px 0px #ffffff85 inset;

  ${device.up.lg`
    max-width: 1052px;
  `};

  ${device.down.lg`
    padding: 32px 0;
    border-radius: 0;
  `}
`;

export const SpecialJobTitle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;

  h2 {
    font-size: 28px;
    font-weight: 700;
    line-height: 32.2px;
    text-align: center;
    color: #fff;
  }

  ${device.down.lg`
    h2 {
      font-size: 28px;
      line-height: 42px;
    }
  `}
`;

export const SpecialJobList = styled.div`
  display: flex;
  flex-flow: row wrap;
  row-gap: 16px;
  column-gap: 8px;
  padding: 0 8px;

  ${device.down.lg`
    padding: 0 4px;
    column-gap: 8px;
  `}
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
  width: 188px;
  height: 281px;
  border-radius: 2px;
  border: solid 1px #ecedef;
  padding: 8px;
  background-color: #fff;
  position: relative;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    width: calc(50% - 4px);
    height: 255px;
    padding: 4px;
    border: none;

    &:hover {
      box-shadow: none;
    }
  `}
`;

const SpecialBadge = styled.span`
  position: absolute;
  z-index: 10;
  top: -1px;
  left: -1px;
  width: 69px;
  height: 20px;
  padding: 0 6px;
  display: flex;
  gap: 2px;
  align-items: center;
  background-image: url('/images/special-bg.png');
  background-repeat: no-repeat;

  span {
    font-size: 10px;
    font-weight: 700;
    line-height: 14px;
    color: #fff;
  }
`;

const FavoriteIconWrapper = styled.div`
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 5;
`;

const CoverContainer = styled.div`
  position: relative;
  border-radius: 2px;
  width: 172px;
  height: 138px;
  background: linear-gradient(180deg, #ffcc21 0%, #ffc400 71.55%);
  padding: 1px;

  /* &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    margin: -1px;
    background-image: linear-gradient(#ffcc21, #ffc400);
    border-radius: inherit;
  } */

  ${device.down.lg`
    width: 100%;
    height: 118px;
  `}
`;

const Cover = styled.div`
  background-color: #fff;
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 3;
  border-radius: 2px;
  display: flex;

  .img-container {
    width: 100px;
    height: 100px;
    overflow: hidden;
    margin: auto;
  }
`;

const defaultCatCss = css`
  content: url('/images/thumbnail-desktop.png');
  object-position: ${props => `-${props.position.x}px -${props.position.y}px`};

  ${device.down.lg`
    content: url('/images/thumbnail-mobile.png');
  `}
`;

const CoverImg = styled.img`
  width: 100%;
  height: 100%;

  ${props => props.position && defaultCatCss};
`;

const Content = styled.div`
  margin-top: 4px;
  height: 123px;
  display: flex;
  flex-direction: column;
  gap: 4px;

  ${device.down.lg`
    padding: 0 4px 8px;
    height: 125px;
  `}
`;

const JobTitle = styled.div`
  font-size: 15px;
  line-height: 23px;

  a::after {
    content: '';
    position: absolute;
    inset: -1px; // border 1px.
    z-index: 3;
  }

  a > span {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  ${device.down.lg`
    font-size: 14px;
    line-height: 21px;

    a::after {
      inset: 0; 
    }
  `}
`;

const RecruiterName = styled.span`
  overflow: hidden;
  font-size: 13px;
  line-height: 21px;
  color: #808089;
`;

const Salary = styled.span`
  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  color: #d14200;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const TimeAndLocationWrapper = styled.div`
  display: flex;
  gap: 8px;
  white-space: nowrap;
  overflow: hidden;
  margin-top: auto;
`;

const TimeAndLocationItem = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;

  .icon {
    flex: 0 0 16px;
  }

  span {
    font-size: 13px;
    line-height: 20px;
  }
`;

export const SpecialJobItem = ({ item, categoryConfig }) => {
  let imgSrc;
  let position = null;
  if (item.job_company_avatar) {
    imgSrc = item.job_company_avatar;
  } else {
    const catId =
      item.job_types?.length > 0 ? item.job_types[0] : item.subcategory_id;
    position = categoryConfig[catId]?.pos;
  }

  return (
    <JobCardWrapper>
      <SpecialBadge>
        <span>Nổi bật</span>
        <img src="/icons/special-job.svg" width={18} height={18} />
      </SpecialBadge>

      <CoverContainer>
        <FavoriteIconWrapper>
          <FavoriteClassifiedIcon id={item.id} />
        </FavoriteIconWrapper>

        <Cover>
          <div className="img-container">
            <CoverImg src={imgSrc} alt="cover" position={position} />
          </div>
        </Cover>
      </CoverContainer>

      <Content>
        <JobTitle>
          <Link href={item.url}>
            <span>{item.title}</span>
          </Link>
        </JobTitle>

        {item.recruiter_name && (
          <RecruiterName>{item.recruiter_name}</RecruiterName>
        )}

        <Salary>{item.price_display}</Salary>

        <TimeAndLocationWrapper>
          <TimeAndLocationItem>
            <img src="/icons/clock.svg" width={16} height={16} />
            <span>{item.publish_display}</span>
          </TimeAndLocationItem>

          <TimeAndLocationItem>
            <img src="/icons/location.svg" width={16} height={16} />
            <span>{item.location}</span>
          </TimeAndLocationItem>
        </TimeAndLocationWrapper>
      </Content>
    </JobCardWrapper>
  );
};
