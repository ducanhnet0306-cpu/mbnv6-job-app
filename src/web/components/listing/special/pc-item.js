import { FavoriteClassifiedIcon } from '@/components/common';
import { device } from '@/styles/break-points';
import {
  getCoverBackgroundColor,
  getSpecialListingDefaultCover
} from '@/utils/common';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import styled from 'styled-components';

const ShrinkItemWrapper = styled.div`
  border-radius: 4px;
  border: solid 1px #a1d6e7;
  position: relative;
  background-color: #fff;

  &.active {
    border: solid 1px var(--default);
  }

  &:hover:not(.active) {
    cursor: pointer;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  &.has-hover-effect:hover {
    .classified-title {
      color: var(--default);
    }
  }
`;

const ShrinkDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
`;

const ShrinkMainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ShrinkTitleWrapper = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const ShrinkSpecialCovers = styled.div`
  display: flex;
  gap: 12px;
  padding: 16px;
`;

const DefaultShrinkCover = styled.div`
  width: 113px;
  height: 64px;
  background-color: #ecedef;
  border-radius: 8px;
  display: flex;
`;

const DefaultCoverImg = styled.img`
  margin: auto;
  width: 64px;
  height: 64px;
  object-fit: none;
  content: url('/images/thumbnail-mobile.png');
  object-position: ${props =>
    `-${props.position?.x}px -${props.position?.y}px`};
`;

const ShrinkCover = styled.img`
  width: 113.33px;
  height: 63.75px;
  object-fit: cover;
  border-radius: 2px;
`;

const AvailableImageCount = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #000;
  margin: auto;
`;

const ItemWrapper = styled.div`
  position: relative;
  background-color: #fff;
  border-radius: 8px;
  border: solid 1px var(--gray30);
  overflow: hidden;
  display: flex;
  gap: 16px;
  height: 200px;
  padding: 12px;

  &:hover {
    cursor: pointer;
    box-shadow: 0px 4px 8px 0px #00000029;
  }

  &.has-hover-effect:hover {
    .salary {
      display: none;
    }

    .quick-view {
      transform: translateX(0) !important;
    }

    .classified-title {
      color: var(--default);
    }
  }
`;

const SpecialBadge = styled.div`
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

const CoverContainer = styled.div`
  width: 259px;
  height: 146px;
  flex: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Description = styled.div`
  display: flex;
  gap: 12px;
  padding-right: 12px;
  max-width: 442px;
  width: 100%;
  flex: none;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
`;

const TitleWrapper = styled.div`
  margin-top: 8px;
  display: flex;
  gap: 12px;
  flex-direction: column;
  width: calc(100% - 88px);

  > span {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    line-height: 21px;
    color: #64646d;
  }

  &::after {
    position: absolute;
    z-index: 10;
    content: '';
    inset: -1px;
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

  position: relative;
  z-index: 15;
`;

const ShrinkTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 21px;
  color: #000;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`;

const Company = styled.div`
  position: relative;
  width: 88px;
  height: 88px;
  flex: none;

  img {
    border: solid 1px #ecedef;
    padding: 4px;
    border-radius: 4px;
  }

  ${device.down.md`
    width: 64px;
    height: 64px;
  `}
`;

const Salary = styled.span`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;
  color: #bf1d28;
`;

const ShrinkSalary = styled.span`
  font-size: 15px;
  font-weight: 400;
  line-height: 23px;
  color: #bf1d28;

  &::after {
    position: absolute;
    z-index: 10;
    content: '';
    inset: -1px;
  }
`;

const ExtraWrapper = styled.div`
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
  justify-content: space-between;
`;

const LocationAndTimeWrapper = styled.div`
  display: flex;
  gap: 12px;
  flex-direction: column;
`;

const LocationAndTimeItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .label {
    font-size: 12px;
    line-height: 18px;
    font-weight: 400;
    color: #b1b3b5;
  }

  .title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 150px;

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

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

const ShrinkLocationAndTimeWrapper = styled.div`
  display: flex;
  gap: 24px;
`;

const ShrinkLocationAndTime = styled.div`
  display: flex;
  gap: 4px;

  .label {
    font-size: 12px;
    line-height: 18px;
    font-weight: 400;
    color: #b1b3b5;
  }

  .title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 220px;

    font-size: 13px;
    line-height: 20px;
    font-weight: 400;
    color: var(--gray70);
  }
`;

/** Special job item bị co lại (khi mở detail sidebar). */
export const ShrinkSpecialJobItem = ({
  item,
  onClick,
  isActive,
  categoryConfig
}) => {
  const covers = item.covers || [];

  const [hasHoverEffect, setHasHoverEffect] = useState(true);

  const getWrapperClasses = () => {
    const classNames = [];

    if (isActive) {
      classNames.push('active');
    }

    if (!isActive && hasHoverEffect) {
      classNames.push('has-hover-effect');
    }

    return classNames.join(' ');
  };

  return (
    <ShrinkItemWrapper className={getWrapperClasses()}>
      {isActive && <ActiveBorder />}

      <SpecialBadge>
        <img src="/icons/special-job.svg" width={18} height={18} alt="" />
        <span>Top Ads</span>
      </SpecialBadge>

      <div>
        <ShrinkDescription>
          <Company>
            {item.company_name ? (
              <>
                {item.company_image && (
                  <img
                    src={item.company_image}
                    alt="Company avatar"
                    width={32}
                    height={32}
                  />
                )}
                <span>{item.company_name}</span>
              </>
            ) : (
              <span>Nhà tuyển dụng cá nhân</span>
            )}
          </Company>

          <ShrinkMainContent>
            <ShrinkTitleWrapper>
              <ShrinkTitle className="classified-title">
                {item.title}
              </ShrinkTitle>

              <FavoriteIconWrapper
                onMouseOver={() => setHasHoverEffect(false)}
                onMouseLeave={() => setHasHoverEffect(true)}
              >
                <FavoriteClassifiedIcon id={item.id} />
              </FavoriteIconWrapper>
            </ShrinkTitleWrapper>

            <ShrinkSalary onClick={() => onClick(item)}>
              {item.price_display}
            </ShrinkSalary>

            <ShrinkLocationAndTimeWrapper>
              <ShrinkLocationAndTime>
                <img src="/icons/location.svg" width={16} height={16} alt="" />
                <div>
                  <div className="label">Địa điểm làm việc</div>
                  <div className="title">{item.location}</div>
                </div>
              </ShrinkLocationAndTime>

              <LocationAndTimeItem>
                <img src="/icons/clock.svg" width={16} height={16} alt="" />{' '}
                <div>
                  <div className="label">Ngày đăng tin</div>
                  <div className="title">{item.publish_display}</div>
                </div>
              </LocationAndTimeItem>
            </ShrinkLocationAndTimeWrapper>
          </ShrinkMainContent>
        </ShrinkDescription>
      </div>

      <Divider />

      <ShrinkSpecialCovers>
        {covers.length > 0 ? (
          <>
            <ShrinkCover src={covers[0]} alt="" />

            {item.total_images > 1 && (
              <DefaultShrinkCover>
                <AvailableImageCount>
                  +{item.total_images - 1}
                </AvailableImageCount>
              </DefaultShrinkCover>
            )}
          </>
        ) : (
          <DefaultShrinkCover>
            <DefaultCoverImg
              alt="Cover"
              position={getSpecialListingDefaultCover(item, categoryConfig)}
            />
          </DefaultShrinkCover>
        )}
      </ShrinkSpecialCovers>

      {isActive && <ActiveRectangle />}
    </ShrinkItemWrapper>
  );
};

const DefaultCoverWrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 16px 12px;
  background-color: ${props => props.bgColor};
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 2px;

  .job-types {
    font-size: 13px;
    font-weight: 700;
    line-height: 20px;
  }

  .company {
    font-size: 10px;
    font-weight: 400;
    line-height: 15px;
  }

  .cover-salary {
    margin-top: auto;
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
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
      <span className="cover-salary">{item.price_display}</span>
    </DefaultCoverWrapper>
  );
};

const ActiveBorder = styled.div`
  left: 0;
  top: 4px;
  position: absolute;
  width: 4px;
  height: calc(100% - 8px);
  background-color: var(--default);
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
`;

const ActiveRectangle = styled.div`
  position: absolute;
  right: -10px;
  top: calc(50% - 5px);
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-left: 10px solid var(--default);
  border-bottom: 5px solid transparent;
`;

const QuickViewWrapper = styled.div`
  margin-left: auto;
  transform: translateX(150%);
  transition: transform 0.5s;
  position: absolute;
  right: 0;

  > button {
    height: 36px;
    width: 132px;
    border-radius: 4px;
    border: solid 1px var(--default);
    padding: 8px 0;
    color: var(--default);
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #fff;

    span {
      font-size: 12px;
      font-weight: 700;
      line-height: 14px;
    }
  }
`;

export const SpecialJobItemPC = ({ item, jobConfig, onClick }) => {
  const [hasHoverEffect, setHasHoverEffect] = useState(true);

  const getWrapperClasses = () => {
    const classNames = [];

    if (hasHoverEffect) {
      classNames.push('has-hover-effect');
    }

    return classNames.join(' ');
  };

  const defaultLogo = '/images/post/default-logo-business.png';

  return (
    <ItemWrapper className={getWrapperClasses()}>
      <SpecialBadge>
        <Image src="/icons/special-job.svg" width={16} height={16} alt="" />
        <span>Top Ads</span>
      </SpecialBadge>
      <Description>
        <Company>
          <Image
            src={item.company_image || defaultLogo}
            alt="Company avatar"
            layout="fill"
          />
        </Company>

        <Info>
          <TitleWrapper onClick={() => onClick(item)}>
            <Title>
              <Link
                href={item.url}
                target="_blank"
                onMouseOver={() => setHasHoverEffect(false)}
                onMouseLeave={() => setHasHoverEffect(true)}
                className="classified-title"
              >
                {item.title}
              </Link>
            </Title>
            <span>{item.company_name}</span>
            {/* <FavoriteIconWrapper
            onMouseOver={() => setHasHoverEffect(false)}
            onMouseLeave={() => setHasHoverEffect(true)}
          >
            <FavoriteClassifiedIcon id={item.id} />
          </FavoriteIconWrapper> */}
          </TitleWrapper>

          <ExtraWrapper>
            <Salary>{item.price_display}</Salary>
            <LocationAndTimeWrapper>
              <LocationAndTimeItem>
                <Image
                  src="/icons/16/location-black.svg"
                  width={16}
                  height={16}
                  alt=""
                />
                <div>
                  <div className="title">{item.location}</div>
                </div>
              </LocationAndTimeItem>

              <LocationAndTimeItem>
                <Image
                  src="/icons/16/clock-black.svg"
                  width={16}
                  height={16}
                  alt=""
                />{' '}
                <div>
                  <div className="title">{item.publish_display}</div>
                </div>
              </LocationAndTimeItem>
            </LocationAndTimeWrapper>
          </ExtraWrapper>
        </Info>
      </Description>

      <QuickViewWrapper className="quick-view">
        <button>
          <span>Xem nhanh</span>
          <img
            alt="quick view"
            src="/icons/quick-view.svg"
            width={20}
            height={20}
          />
        </button>
      </QuickViewWrapper>
    </ItemWrapper>
  );
};
