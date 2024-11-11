import { device, size } from '@/styles/break-points';
import { getCoverBackgroundColor } from '@/utils/common';
import styled from 'styled-components';

const ItemWrapper = styled.div`
  ${device.down.lg`
    position: relative;
    background-color: #fff;
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 16px;
    height: 375px;
    box-shadow: 0px 4px 8px 0px #00000029;
  `}

  ${device.up.lg`
    position: relative;
    background-color: #fff;
    border-radius: 4px;
    border: solid 1px var(--gray30);
    overflow: hidden;
    display: flex;
    align-items: center;
    gap: 16px;
    height: 146px;
  `}
`;

const SpecialBadge = styled.div`
  ${device.down.lg`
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
  `}

  ${device.up.lg`
    position: absolute;
    right: 0;
    top: 0;
    z-index: 10;
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    gap: 2px;
    padding-right: 2px;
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
    flex-direction: column;
    padding: 0 12px;
  `}

  ${device.up.lg`
    padding-right: 12px;
    max-width: 442px;
    width: 100%;
    flex: none;
  `}
`;

const Company = styled.div`
  ${device.down.lg`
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
  `}

  ${device.up.lg`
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
  `}
`;

const TitleWrapper = styled.div`
  ${device.up.lg`
    margin-top: 8px;
    display: flex;
    gap: 12px;
    align-items: center;
  `}
`;

const Title = styled.h2`
  @media (max-width: ${size.lg - 0.2}px) {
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
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;

    color: #bf1d28;
  `}

  ${device.up.lg`
    font-size: 15px;
    font-weight: 400;
    line-height: 23px;
    color: #bf1d28;

    white-space: nowrap;
    max-width: 125px;
    overflow: hidden;
    text-overflow: ellipsis;
  `}
`;

const ExtraWrapper = styled.div`
  ${device.down.lg`
    display: flex;
    gap: 8px;
    flex-direction: column;
  `}

  ${device.up.lg`
    margin-top: 12px;
    display: flex;
    flex-direction: row-reverse;
    position: relative;
    justify-content: space-between;
  `}
`;

const LocationAndTimeWrapper = styled.div`
  ${device.down.lg`
    display: flex;
    gap: 16px;
  `}

  ${device.up.lg`
    display: flex;
    gap: 24px;
  `}
`;

const LocationAndTimeItem = styled.div`
  ${device.down.lg`
    display: flex;
    gap: 2px;
    align-items: center;
    max-width: 50%;

    picture {
      width: 16px;
      height: 16px;
    }

    .text-wrapper {
      max-width: calc(100% - 16px);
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

    .label {
      display: none;
    }
  `}

  ${device.up.lg`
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
  `}
`;

/** Vì render theo `isMobile` (client-side) nên SSR luôn render Component này.
 * Do đó cần khởi tạo css cho phiên bản desktop (sử dụng media min-width lg) tránh layout-shift trên desktop.
 */
export const SpecialJobItemMobile = ({ item, jobConfig, onClick }) => {
  return (
    <ItemWrapper>
      <SpecialBadge>
        <span>Top Ads</span>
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

        <TitleWrapper>
          <Title onClick={() => onClick(item)}>{item.title}</Title>
        </TitleWrapper>

        <ExtraWrapper>
          <Salary>{item.price_display}</Salary>

          <LocationAndTimeWrapper>
            <LocationAndTimeItem className="location">
              <picture>
                <source
                  media={`(max-width: ${size.lg - 0.2}px)`}
                  srcSet="/icons/location.svg"
                />
                <img src="/icons/location-gray.svg" alt="" />
              </picture>

              <div className="text-wrapper">
                <div className="label">Địa điểm làm việc</div>
                <div className="title">{item.location}</div>
              </div>
            </LocationAndTimeItem>

            <LocationAndTimeItem>
              <picture>
                <source
                  media={`(max-width: ${size.lg - 0.2}px)`}
                  srcSet="/icons/clock.svg"
                />
                <img src="/icons/clock-gray.svg" alt="" />
              </picture>

              <div className="text-wrapper">
                <div className="label">Ngày đăng tin</div>
                <div className="title">{item.publish_display}</div>
              </div>
            </LocationAndTimeItem>
          </LocationAndTimeWrapper>
        </ExtraWrapper>
      </Description>
    </ItemWrapper>
  );
};
