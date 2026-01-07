import { PartnerBadgeWrapper } from '@/components/common';
import { device } from '@/styles/break-points';
import Link from 'next/link';
import { useState } from 'react';
import styled, { css } from 'styled-components';

const ShrinkItemWrapper = styled.div`
  border-radius: 12px;
  outline: solid 1px #dadcdf;
  position: relative;
  padding: 12px;

  ${props =>
    props.hasBackground &&
    css`
      background-color: #ffffff;
    `}

  &.active {
    outline: solid 2px #bf1d28;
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

const ShrinkDescriptionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ShrinkDescription = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
  flex: none;
`;

const ShrinkMainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: calc(100% - 96px);

  ${device.down.md`
    width: calc(100% - 72px);
  `}
`;

const ShrinkTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  > span,
  .organization-name {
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
    &.level3 {
      width: auto;
    }
  }
`;

const ItemWrapper = styled.div`
  position: relative;
  background-color: #fff;
  border-radius: 8px;
  border: solid 1px var(--gray30);
  overflow: hidden;
  display: flex;
  gap: 16px;
  padding: 12px;

  &:hover {
    cursor: pointer;
    box-shadow: 0px 6px 6px 0px #00537d1a;
  }

  &.has-hover-effect:hover {
    .quick-view {
      opacity: 1 !important;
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

const Description = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;
  flex: none;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: calc(100% - 96px);

  ${device.down.md`
      width: calc(100% - 72px);
  `}
`;

const TitleWrapper = styled.div`
  display: flex;
  gap: 12px;
  flex-direction: column;

  > span,
  .organization-name {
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
    &.level3 {
      width: unset;
    }
  }
  .icon-verify {
    margin-bottom: 2px;
    background: url(/icons/16/verify-green.svg) center center no-repeat;
    width: 16px;
    min-width: 16px;
    height: 16px;
  }
`;

const Title = styled.h2`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #000;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  overflow-wrap: break-word;

  a::after {
    position: absolute;
    z-index: 15;
    content: '';
    inset: -1px;
  }
`;

const ShrinkTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #000;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
`;

const Company = styled.img`
  width: 88px;
  height: 88px;
  flex: none;

  border: solid 1px #ecedef;
  padding: 4px;
  border-radius: 4px;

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

  &::after {
    position: absolute;
    z-index: 10;
    content: '';
    inset: -1px;
  }
`;

const ShrinkSalary = styled.span`
  font-size: 18px;
  font-weight: 700;
  line-height: 27px;

  color: #bf1d28;

  &::after {
    position: absolute;
    z-index: 10;
    content: '';
    inset: -1px;
  }
`;

const ExtraWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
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
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;

    font-size: 14px;
    line-height: 21px;
    font-weight: 400;
    color: #000000;
  }
`;

const ShrinkLocationAndTimeWrapper = styled.div`
  display: flex;
  gap: 12px;
  flex-direction: column;
`;

const ShrinkLocationAndTime = styled.div`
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
    max-width: 220px;

    font-size: 14px;
    line-height: 21px;
    font-weight: 400;
    color: #000000;
  }
`;

/** Special job item bị co lại (khi mở detail sidebar). */
export const ShrinkSpecialJobItem = ({
  item,
  onClick,
  isActive,
  hasBackground
}) => {
  const defaultLogo = '/images/post/default-logo-business.png';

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
  const orgType = item?.org?.is_partner
    ? 'partner'
    : item?.org?.org_level == 3
    ? 'level3'
    : '';

  return (
    <ShrinkItemWrapper
      hasBackground={hasBackground}
      className={getWrapperClasses()}
    >
      <SpecialBadge>
        <img src="/icons/special-job.svg" width={16} height={16} alt="" />
        <span>Top Ads</span>
      </SpecialBadge>

      <ShrinkDescriptionWrapper>
        <ShrinkDescription>
          <Company src={item.org?.logo || defaultLogo} alt="Company avatar" />

          <ShrinkMainContent>
            <ShrinkTitleWrapper>
              <ShrinkTitle className="classified-title">
                {item.title}
              </ShrinkTitle>
              <PartnerBadgeWrapper
                isVerifiedPartner={item?.org?.is_partner}
                orgType={orgType}
              >
                {item.org?.name && (
                  <span className={`organization-name ${orgType}`}>
                    {item.org?.name?.toUpperCase()}
                  </span>
                )}
              </PartnerBadgeWrapper>

              {/* <FavoriteIconWrapper
                onMouseOver={() => setHasHoverEffect(false)}
                onMouseLeave={() => setHasHoverEffect(true)}
              >
                <FavoriteClassifiedIcon id={item.id} />
              </FavoriteIconWrapper> */}
            </ShrinkTitleWrapper>
          </ShrinkMainContent>
        </ShrinkDescription>

        <ShrinkSalary onClick={() => onClick(item)}>
          {item.price_display}
        </ShrinkSalary>
        <ShrinkLocationAndTimeWrapper>
          <ShrinkLocationAndTime>
            <img
              src="/icons/16/location-black.svg"
              width={16}
              height={16}
              alt=""
            />
            <div>
              <div className="title">{item.location}</div>
            </div>
          </ShrinkLocationAndTime>

          <LocationAndTimeItem>
            <img
              src="/icons/16/clock-black.svg"
              width={16}
              height={16}
              alt=""
            />
            <div>
              <div className="title">{item.publish_display}</div>
            </div>
          </LocationAndTimeItem>
        </ShrinkLocationAndTimeWrapper>
      </ShrinkDescriptionWrapper>
      {isActive && <ActiveRectangle />}
    </ShrinkItemWrapper>
  );
};

const ActiveRectangle = styled.div`
  position: absolute;
  right: -10px;
  top: calc(50% - 10px);
  width: 0;
  height: 0;
  border-top: 10px solid transparent;
  border-left: 10px solid #bf1d28;
  border-bottom: 10px solid transparent;
`;

const QuickViewWrapper = styled.div`
  margin-left: auto;
  opacity: 0;
  transition: opacity 0.2s ease-in;
  position: absolute;
  right: 12px;
  bottom: 48px;

  &:hover {
    span {
      text-decoration: underline;
      text-decoration-thickness: 2px;
    }
  }

  > button {
    width: 145px;
    height: 40px;
    border-radius: 8px;
    border: solid 1px var(--default);
    padding: 8px 0;
    color: var(--default);
    display: flex;
    gap: 8px;
    justify-content: center;
    align-items: center;
    background-color: #fff;

    span {
      font-size: 15px;
      font-weight: 600;
      line-height: 150%;
    }
  }

  &::after {
    position: absolute;
    z-index: 15;
    content: '';
    inset: -1px;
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
  const orgType = item?.org?.is_partner
    ? 'partner'
    : item?.org?.org_level == 3
    ? 'level3'
    : '';

  return (
    <ItemWrapper className={getWrapperClasses()}>
      <SpecialBadge>
        <img src="/icons/special-job.svg" width={16} height={16} alt="" />
        <span>Top Ads</span>
      </SpecialBadge>
      <Description>
        <Company src={item.org?.logo || defaultLogo} alt="Company avatar" />

        <Info>
          <TitleWrapper>
            <Title>
              <Link
                href={item.url}
                target="_blank"
                onMouseLeave={() => setHasHoverEffect(true)}
                className="classified-title"
              >
                {item.title}
              </Link>
            </Title>
            <PartnerBadgeWrapper
              isVerifiedPartner={item?.org?.is_partner}
              orgType={orgType}
              isListing={true}
            >
              {item.org?.name && (
                <>
                  <span className={`organization-name ${orgType}`}>
                    {item.org?.name?.toUpperCase()}
                  </span>
                  {orgType == 'level3' && <span className="icon-verify" />}
                </>
              )}
            </PartnerBadgeWrapper>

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
                <img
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
                <img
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

      <QuickViewWrapper onClick={() => onClick(item)} className="quick-view">
        <button>
          <span>Xem nhanh</span>
          <img
            alt="quick view"
            src="/icons/quick-view.svg"
            width={24}
            height={24}
          />
        </button>
      </QuickViewWrapper>
    </ItemWrapper>
  );
};
