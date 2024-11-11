import { FavoriteClassifiedIcon } from '@/components/common';
import {
  getCoverBackgroundColor,
  getSpecialListingDefaultCover
} from '@/utils/common';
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
  border-radius: 4px;
  border: solid 1px var(--gray30);
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 16px;
  height: 146px;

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
  right: 0;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px 6px;
  width: 75px;
  height: 22px;
  background-image: url('/images/listing-special-bg.png');
  background-repeat: no-repeat;

  span {
    font-size: 12px;
    font-weight: 700;
    line-height: 14px;
    color: #fff;
    white-space: nowrap;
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
  padding-right: 12px;
  max-width: 442px;
  width: 100%;
  flex: none;
`;

const TitleWrapper = styled.div`
  margin-top: 8px;
  display: flex;
  gap: 12px;
  align-items: center;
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
  display: flex;
  gap: 8px;
  align-items: center;
  font-family: system-ui;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #212325;
  height: 32px;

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

  &::after {
    position: absolute;
    z-index: 10;
    content: '';
    inset: -1px;
  }
`;

const Salary = styled.span`
  font-size: 15px;
  font-weight: 400;
  line-height: 23px;
  color: #bf1d28;

  white-space: nowrap;
  max-width: 125px;
  overflow: hidden;
  text-overflow: ellipsis;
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
  position: relative;
  justify-content: space-between;
`;

const LocationAndTimeWrapper = styled.div`
  display: flex;
  gap: 24px;
`;

const LocationAndTimeItem = styled.div`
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

  return (
    <ItemWrapper className={getWrapperClasses()}>
      <SpecialBadge>
        <img src="/icons/special-job.svg" width={18} height={18} alt="" />
        <span>Top Ads</span>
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
        <Company onClick={() => onClick(item)}>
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

        <TitleWrapper>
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

          {/* <FavoriteIconWrapper
            onMouseOver={() => setHasHoverEffect(false)}
            onMouseLeave={() => setHasHoverEffect(true)}
          >
            <FavoriteClassifiedIcon id={item.id} />
          </FavoriteIconWrapper> */}
        </TitleWrapper>

        <ExtraWrapper>
          <LocationAndTimeWrapper>
            <LocationAndTimeItem>
              <img
                src="/icons/location-gray.svg"
                width={16}
                height={16}
                alt=""
              />
              <div>
                <div className="label">Địa điểm làm việc</div>
                <div className="title">{item.location}</div>
              </div>
            </LocationAndTimeItem>

            <LocationAndTimeItem>
              <img src="/icons/clock-gray.svg" width={16} height={16} alt="" />{' '}
              <div>
                <div className="label">Ngày đăng tin</div>
                <div className="title">{item.publish_display}</div>
              </div>
            </LocationAndTimeItem>
          </LocationAndTimeWrapper>

          <Salary className="salary">{item.price_display}</Salary>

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
        </ExtraWrapper>
      </Description>
    </ItemWrapper>
  );
};
