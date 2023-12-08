import { FavoriteClassifiedIcon, ListingCover } from '@/components/common';
import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import Link from 'next/link';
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
    padding: 32px 0;
    border-radius: 0;
  `}
`;

export const SpecialJobContentWrapper = styled.div`
  margin: 40px 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const SpecialJobTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;

  &.sub-title {
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
  }
`;

export const SpecialJobTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  span {
    font-size: 32px;
    font-weight: 700;
    line-height: 37px;
    text-align: left;
    color: #043c9a;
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
  row-gap: 24px;
  column-gap: calc((100% - (3 * 363px)) / 2);

  ${device.down.lg`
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
  width: 31%;
  height: 381px;
  border-radius: 8px;
  border: solid 1px #ecedef;
  position: relative;
  box-shadow: 0px 4px 8px 0px #00000029;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    width: 100%;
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
    margin-left: 12px;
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
  width: 100%;
  height: 204px;

  .bgr-img {
    width: 100%;
    height: 100%;
    background-color: red;
    border-radius: inherit;
  }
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
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;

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

export const SpecialJobItem = ({ item, categoryConfig, onTrackingGA }) => {
  console.log('item', item);
  return (
    <JobCardWrapper
      onClick={() => onTrackingGA(item, Constant.ga.post_list_name.special)}
    >
      <SpecialBadge>
        <span>Nổi bật</span>
        <img src="/icons/special-job.svg" width={16} height={16} />
      </SpecialBadge>

      <CoverContainer>
        {/* <FavoriteIconWrapper>
        <FavoriteClassifiedIcon id={item.id} />
      </FavoriteIconWrapper> */}

        <div className="bgr-img">
          <ListingCover item={item} categoryConfig={categoryConfig} />
        </div>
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

SpecialJobItem.defaultProps = {
  onTrackingGA: () => void 0
};
