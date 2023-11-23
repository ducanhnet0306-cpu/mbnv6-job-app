import { FavoriteCandidateIcon } from '@/components/common';
import { Resources } from '@/resources';
import { device, size } from '@/styles/break-points';
import { getCandidateStatus, toVnDate } from '@/utils/common';
import Link from 'next/link';
import { styled } from 'styled-components';

export const PotentialCandidateWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px;
  border: solid 1px #dfe7eb;
  padding: 16px 0 24px 0;
  background-color: #fff;

  ${device.down.lg`
    padding: 0;
    padding-bottom: 24px;
    gap: 16px;
    border-radius: 0;
    border-left: none;
    border-right: none;
  `}
`;

export const PotentialCandidateListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 0;
  `}
`;

export const PotentialCandidateTitle = styled.h2`
  padding: 0 16px;
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: 24px;
  line-height: 32px;

  ${device.down.lg`
    padding: 16px;
    border-bottom: solid 1px #e5e5e5;
  `}
`;

export const PotentialCandidateList = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 16px;
  padding: 0 8px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 0;
  `}
`;

const PotentialCandidateCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: calc(50% - 15px);
  height: 149px;
  padding: 12px;
  border: solid 1px #dadcdf;
  border-radius: 4px;
  position: relative;

  &:hover {
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 7px 0px;
  }

  ${device.down.lg`
    flex-direction: column;
    padding: 12px;
    border: 0;
    width: 100%;
    height: 148px;

    &:hover {
      box-shadow: none;
    }
  `}
`;

const Cover = styled.div`
  flex: none;
  width: 100px;
  height: 100px;
  position: relative;

  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
  }

  ${device.down.lg`
    width: 80px;
    height: 80px;
    img {
      border-radius: 4px;
    }
  `}
`;

export const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: 8px;
  background: #084ab9a6;
  padding: 1px 8px;

  position: absolute;
  left: 7px;
  bottom: 4px;

  span {
    font-size: 12px;
    line-height: 18px;
    color: #fff;

    ${device.down.md`
      font-size: 10px;
    `}
  }

  ${device.down.lg`
    gap: 2px;
    padding: 1px 5px;
    left: 6px;
  `}
`;

const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
  position: relative;
  max-width: 100%;

  ${device.down.lg`
    max-height: 80px;
  `}
`;

const Divider = styled.div`
  height: 1px;
  width: 100%;
  background-color: #e5e5e5;

  ${device.up.lg`
    display: none;
  `}
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  overflow: hidden;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const CandidateNameWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: calc(100% - 32px);

  a {
    font-size: 15px;
    line-height: 23px;
    font-weight: 700;
    color: #000;

    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  a::after {
    content: '';
    position: absolute;
    inset: -17px; // padding: 16, border 1.
    z-index: 1;
  }

  @media (max-width: ${size.lg}px) {
    a {
      font-size: 14px;
      line-height: 21px;
    }

    a::after {
      inset: -12px -12px -56px -12px;
      /* bottom: padding 12, gap: 8, job type height 36 */
    }
  }
`;

const FavoriteIconWrapper = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
`;

const JobStatus = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    color: ${props => props.color};
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
    }
  `}
`;

const LocationAndUpdatedWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  span {
    font-size: 13px;
    line-height: 20px;
    color: var(--gray70);
  }

  ${device.down.lg`
    span {
      line-height: 18px;
    }
  `}
`;

const LocationAndUpdated = ({ location, updated }) => (
  <LocationAndUpdatedWrapper>
    {location && (
      <Item>
        <img alt="location" src="/icons/potential-candidate-location.svg" />
        <span className="name">{location}</span>
      </Item>
    )}

    <Item>
      <img alt="updated" src="/icons/potential-candidate-time.svg" />
      <span className="name">{toVnDate(updated)}</span>
    </Item>
  </LocationAndUpdatedWrapper>
);

const JobName = styled.div`
  display: flex;
  gap: 4px;
  height: 40px;

  .icon {
    min-width: 16px;
    height: 16px;
    background: url('/icons/potential-candidate-job.svg') center no-repeat;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  ${device.down.lg`
    height: 36px;
    .title {
      font-size: 12px;
      line-height: 18px;
    }
  `}
`;

export const PotentialCandidateItem = ({ item, jobTypes, citiesConfig }) => {
  const getJobName = id => jobTypes.find(i => i.id === id)?.name || id;
  const jobNames = item.job_types?.map(i => getJobName(i)).join(', ');

  const candidateStatus = getCandidateStatus(item.is_ready);
  const getCityName = () => {
    if (item.locations) {
      const city = citiesConfig[item.locations[0]];

      if (city?.parent > 0) {
        return citiesConfig[city.parent]?.name;
      } else {
        return city?.name;
      }
    }
  };

  return (
    <>
      <PotentialCandidateCardWrapper>
        <DesktopWrapper>
          <Cover>
            <img
              className="avatar"
              src={item.avatar || Resources.images.defaultAvatar}
              alt="avatar"
            />

            {item.is_satisfied && (
              <GoodCandidateBadge>
                <img src="/icons/good-candidate.svg" />
                <span>Hồ sơ tốt</span>
              </GoodCandidateBadge>
            )}
          </Cover>

          <Content>
            <FavoriteIconWrapper>
              <FavoriteCandidateIcon id={item.user_id} />
            </FavoriteIconWrapper>

            <CandidateNameWrapper>
              <Link href={`${Resources.pages.candidates}/${item.user_id}`}>
                <span className="full-name">{item.full_name}</span>
              </Link>
            </CandidateNameWrapper>

            {item.is_ready && (
              <JobStatus
                icon={candidateStatus.icon}
                color={candidateStatus.color}
              >
                <span className="icon" />
                <span className="name">{candidateStatus.name}</span>
              </JobStatus>
            )}

            <LocationAndUpdated
              location={getCityName()}
              updated={item.changed_at}
            />

            <div className="pc-only">
              <JobName>
                <span className="icon" />
                <span className="title">{jobNames}</span>
              </JobName>
            </div>
          </Content>
        </DesktopWrapper>

        <div className="mobile-only">
          <JobName>
            <span className="icon" />
            <span className="title">{jobNames}</span>
          </JobName>
        </div>
      </PotentialCandidateCardWrapper>

      <Divider />
    </>
  );
};
