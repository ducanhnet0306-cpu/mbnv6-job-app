import { device, size } from '@/styles/break-points';
import { getCoverBackgroundColor } from '@/utils/common';
import Image from 'next/image';
import styled from 'styled-components';

const ItemWrapper = styled.div`
  ${device.down.lg`
    position: relative;
    background-color: #fff;
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 8px;
    border: 1px solid #DADCDF;
    padding: 12px;
  `}

  ${device.up.lg`
    position: relative;
    background-color: #fff;
    border-radius: 8px;
    border: solid 1px var(--gray30);
    overflow: hidden;
    display: flex;
    gap: 16px;
    padding: 12px;
  `}
`;

const SpecialBadge = styled.div`
  ${device.down.lg`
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
  `}

  ${device.up.lg`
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
  `}
`;

const CoverContainer = styled.div`
  ${device.down.lg`
    width: 100%;
    height: 184px;
    flex: none;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `}

  ${device.up.lg`
    width: 259px;
    height: 146px;
    flex: none;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `}
`;

const DefaultCoverWrapper = styled.div`
  @media (max-width: ${size.lg - 0.2}px) {
    width: 100%;
    height: 100%;
    padding: 16px;
    background-color: ${props => props.bgColor};
    color: #fff;
    display: flex;
    flex-direction: column;

    .cover-job-types {
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }

    .cover-company {
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
    }

    .cover-salary {
      margin-top: auto;
      font-size: 20px;
      font-weight: 700;
      line-height: 30px;
    }
  }

  @media (min-width: ${size.lg}px) {
    width: 100%;
    height: 100%;
    padding: 16px 12px;
    background-color: ${props => props.bgColor};
    color: #fff;
    display: flex;
    flex-direction: column;
    gap: 2px;

    .cover-job-types {
      font-size: 13px;
      font-weight: 700;
      line-height: 20px;
    }

    .cover-company {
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
  }
`;

const DefaultCover = ({ item, jobConfig, bgColor }) => {
  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id =>
    jobConfig?.job_types?.find(i => i.id === id)?.name || '';

  return (
    <DefaultCoverWrapper bgColor={bgColor}>
      <span className="cover-job-types">{getJobNames(item.job_types)}</span>
      {item.company_name && (
        <span className="cover-company">{item.company_name}</span>
      )}
      <span className="cover-salary">{item.price_display}</span>
    </DefaultCoverWrapper>
  );
};

const Description = styled.div`
  ${device.down.lg`
    display: flex;
    gap: 8px;
  `}

  ${device.up.lg`
    display: flex;
    gap: 12px;
    width: 100%;
    flex: none;
  `}
`;

const Company = styled.div`
  ${device.down.lg`
    position: relative;
    width: 64px;
    height: 64px;
    flex: none;

    img {
      border: solid 1px #ecedef;
      padding: 4px;
      border-radius: 4px;
    }
  `}

  ${device.up.lg`
    position: relative;
    width: 88px;
    height: 88px;
    flex: none;

    img {
      border: solid 1px #ecedef;
      padding: 4px;
      border-radius: 4px;
    }
  `}
`;

const TitleWrapper = styled.div`
  ${device.up.lg`
    display: flex;
    gap: 12px;
    flex-direction: column;

    > span {
      font-size: 14px;
      line-height: 21px;
      color: #64646D;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `}

  ${device.down.lg`
    display: flex;
    gap: 4px;
    flex-direction: column;

    > span {
      font-size: 12px;
      line-height: 18px;
      color: #64646D;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `}
`;

const Title = styled.h2`
  @media (max-width: ${size.lg - 0.2}px) {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #000;

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    overflow-wrap: break-word;

    &::after {
      position: absolute;
      z-index: 10;
      content: '';
      inset: -1px;
    }
  }

  @media (min-width: ${size.lg}px) {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #000;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    position: relative;
    z-index: 15;
  }
`;

const Salary = styled.span`
  ${device.down.lg`
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;

    color: #BF1D28;
  `}

  ${device.up.lg`
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #bf1d28;
  `}
`;

const ExtraWrapper = styled.div`
  ${device.down.lg`
    display: flex;
    gap: 8px;
    flex-direction: column;
  `}

  ${device.up.lg`
    display: flex;
    flex-direction: column;
    gap: 16px;
    position: relative;
    justify-content: space-between;
  `}
`;

const LocationAndTimeWrapper = styled.div`
  ${device.down.lg`
    display: flex;
    flex-direction: column;
    gap: 8px;
  `}

  ${device.up.lg`
    display: flex;
    gap: 12px;
    flex-direction: column;
  `}
`;

const LocationAndTimeItem = styled.div`
  ${device.down.lg`
    display: flex;
    gap: 2px;
    align-items: center;

    picture {
      width: 16px;
      height: 16px;
    }

    .text-wrapper {
      max-width: calc(100% - 16px);
    }

    .title {
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;

      font-size: 13px;
      line-height: 20px;
      font-weight: 400;
      color: #000000;
    }
  `}

  ${device.up.lg`
    display: flex;
    gap: 4px;
    align-items: center;

    .label {
      font-size: 12px;
      line-height: 18px;
      font-weight: 400;
      color: #b1b3b5;
    }

    picture {
      width: 16px;
      height: 16px;
    }

    .title {
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;

      font-size: 13px;
      line-height: 20px;
      font-weight: 400;
      color: #000000;
    }
  `}
`;

const Info = styled.div`
  ${device.down.lg`
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: calc(100% - 72px);
  `}

  ${device.up.lg`
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: calc(100% - 96px);
  `}
`;

/** Vì render theo `isMobile` (client-side) nên SSR luôn render Component này.
 * Do đó cần khởi tạo css cho phiên bản desktop (sử dụng media min-width lg) tránh layout-shift trên desktop.
 */
export const SpecialJobItemMobile = ({ item, jobConfig, onClick }) => {
  const defaultLogo = '/images/post/default-logo-business.png';
  return (
    <ItemWrapper>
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
          <TitleWrapper>
            <Title onClick={() => onClick(item)}>{item.title}</Title>
            {item.company_name && <span>{item.company_name}</span>}
          </TitleWrapper>

          <ExtraWrapper className="pc-only">
            <Salary>{item.price_display}</Salary>

            <LocationAndTimeWrapper>
              <LocationAndTimeItem className="location">
                <picture>
                  <source
                    media={`(max-width: ${size.lg - 0.2}px)`}
                    srcSet="/icons/16/location-black.svg"
                  />
                  <img src="/icons/16/location-black.svg" alt="" />
                </picture>

                <div className="text-wrapper">
                  <div className="title">{item.location}</div>
                </div>
              </LocationAndTimeItem>

              <LocationAndTimeItem>
                <picture>
                  <source
                    media={`(max-width: ${size.lg - 0.2}px)`}
                    srcSet="/icons/16/clock-black.svg"
                  />
                  <img src="/icons/16/clock-black.svg" alt="" />
                </picture>

                <div className="text-wrapper">
                  <div className="title">{item.publish_display}</div>
                </div>
              </LocationAndTimeItem>
            </LocationAndTimeWrapper>
          </ExtraWrapper>
        </Info>
      </Description>

      {/**
       * Chỉ hiển thị ở mobile
       */}
      <ExtraWrapper className="mobile-only">
        <Salary>{item.price_display}</Salary>

        <LocationAndTimeWrapper>
          <LocationAndTimeItem className="location">
            <picture>
              <source
                media={`(max-width: ${size.lg - 0.2}px)`}
                srcSet="/icons/16/location-black.svg"
              />
              <img src="/icons/16/location-black.svg" alt="" />
            </picture>

            <div className="text-wrapper">
              <div className="title">{item.location}</div>
            </div>
          </LocationAndTimeItem>

          <LocationAndTimeItem>
            <picture>
              <source
                media={`(max-width: ${size.lg - 0.2}px)`}
                srcSet="/icons/16/clock-black.svg"
              />
              <img src="/icons/16/clock-black.svg" alt="" />
            </picture>

            <div className="text-wrapper">
              <div className="title">{item.publish_display}</div>
            </div>
          </LocationAndTimeItem>
        </LocationAndTimeWrapper>
      </ExtraWrapper>
    </ItemWrapper>
  );
};
