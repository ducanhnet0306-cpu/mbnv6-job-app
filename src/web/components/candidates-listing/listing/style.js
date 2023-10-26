import { FavoriteCandidateIcon } from '@/components/common';
import { Resources } from '@/resources';
import { device, size } from '@/styles/break-points';
import { getCandidateStatus, toVnDate } from '@/utils/common';
import Link from 'next/link';
import styled from 'styled-components';

export const CandidateListingWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 16px 0 24px 0;
  background-color: #fff;
  margin-bottom: ${props => (props.isEmpty ? '32px' : '0px')};

  ${device.down.lg`
    padding: 0;
    padding-bottom: 24px;
    gap: 16px;
    border-radius: 0;
    border-left: none;
    border-right: none;
  `}
`;

export const CandidateListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 0;
  `}
`;

const TotalView = styled.div`
  font-size: 14px;
  line-height: 21px;
  font-weight: 400;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 4px;

  .available {
    display: flex;
    gap: 8px;
    color: #084ab9;

    span {
      font-weight: 700;
    }

    .buy-view {
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
      color: #d93843;
      cursor: pointer;
      text-decoration: underline;
    }
  }

  .need-buy {
    display: flex;
    gap: 8px;

    .title {
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      color: var(--default);
    }

    .buy-view {
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
      color: #d93843;
      cursor: pointer;
      text-decoration: underline;
    }
  }

  ${device.down.md`
    padding-top: 16px;
    padding-bottom: 8px;
  `}
`;

export const TitleCandidate = styled.div`
  font-size: 24px;
  font-weight: 400;
  line-height: 32px;
  color: #212325;
  padding: 0 16px;
`;

export const CandidateList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 16px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 0;
  `}
`;

const CandidateCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
  padding: 16px;
  border: solid 1px #dadcdf;
  border-radius: 4px;
  position: relative;
  cursor: pointer;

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
  width: 118px;
  height: 118px;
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

const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: 0 0 4px 4px;
  background-color: var(--default);
  padding: 2px;

  position: absolute;
  bottom: 0;
  width: 100%;

  font-size: 14px;
  line-height: 21px;
  color: #fff;

  ${device.down.lg`
    gap: 2px;
    font-size: 12px;
    line-height: 18px;
  `}
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;

  ${device.down.lg`
    gap: 4px;
  `}
`;

const CandidateNameWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  a {
    font-size: 15px;
    line-height: 23px;
    font-weight: 700;
    color: #000;
  }

  a::after {
    content: '';
    position: absolute;
    inset: -17px; // padding: 16, border 1.
    z-index: 1;
  }

  span::after {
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

    span {
      font-size: 14px;
      line-height: 21px;
    }

    span::after {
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
  padding: 16px 16px 0px 0px;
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

const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
  align-items: center;
  position: relative;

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

const LocationAndUpdated = ({ location, updated }) => (
  <LocationAndUpdatedWrapper>
    <Item>
      <img alt="location" src="/icons/potential-candidate-location.svg" />
      <span className="name">{location}</span>
    </Item>

    <Item>
      <img alt="updated" src="/icons/potential-candidate-time.svg" />
      <span className="name">{toVnDate(updated)}</span>
    </Item>
  </LocationAndUpdatedWrapper>
);

export const CandidateItem = ({ item, citiesConfig, jobTypes, openDetail }) => {
  const getJobName = id => jobTypes.find(ele => ele.id == id)?.name;
  const locationName = citiesConfig[item.city_id]?.name;
  const jobsName = item.job_types?.map(i => getJobName(i)).join(', ');
  const candidateStatus = getCandidateStatus(item.is_ready);

  return (
    <>
      <CandidateCardWrapper>
        <FavoriteIconWrapper>
          <FavoriteCandidateIcon id={item.user_id} />
        </FavoriteIconWrapper>

        <DesktopWrapper>
          <Cover>
            <img
              className="avatar"
              src={item.avatar || '/images/potential-candidate-avatar.png'}
              alt="avatar"
            />

            {item.is_satisfied && (
              <GoodCandidateBadge>
                <img src="/icons/good-candidate.svg" width={16} height={16} />
                <span>Hồ sơ tốt</span>
              </GoodCandidateBadge>
            )}
          </Cover>

          <Content>
            <CandidateNameWrapper>
              {/* <Link href={`${Resources.pages.candidates}/${item.user_id}`}>
                <span className="full-name">{item.full_name}</span>
              </Link> */}

              <span className="full-name" onClick={() => openDetail(item)}>
                {item.full_name}
              </span>
            </CandidateNameWrapper>

            <JobStatus
              icon={candidateStatus.icon}
              color={candidateStatus.color}
            >
              <span className="icon" />
              <span className="name">{candidateStatus.name}</span>
            </JobStatus>

            <LocationAndUpdated
              location={locationName}
              updated={item.changed_at}
            />

            <div className="pc-only">
              <JobName>
                <span className="icon" />
                <span className="title">{jobsName}</span>
              </JobName>
            </div>
          </Content>
        </DesktopWrapper>

        <div className="mobile-only">
          <JobName>
            <span className="icon" />
            <span className="title">{jobsName}</span>
          </JobName>
        </div>
      </CandidateCardWrapper>

      <Divider />
    </>
  );
};

export const CandidateTotalView = ({ onBuyView, totalView }) => {
  return (
    <TotalView>
      <img src="/icons/view-icon.svg" height={20} width={20} />
      {totalView > 0 ? (
        <div className="available">
          <div>
            Bạn còn <span>{totalView} lượt </span>xem hồ sơ
          </div>
          {' - '}
          <span className="buy-view" onClick={onBuyView}>
            Mua thêm
          </span>
        </div>
      ) : (
        <div className="need-buy">
          <span className="title">Hết lượt xem hồ sơ</span>
          {' - '}
          <span className="buy-view" onClick={onBuyView}>
            Mua ngay
          </span>
        </div>
      )}
    </TotalView>
  );
};
