import { FavoriteCandidateIcon } from '@/components/common';
import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import Link from 'next/link';
import { useEffect, useState } from 'react';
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
    gap: 1px;
  `}
`;

const PotentialCandidateCardWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: calc(50% - 16px);
  padding: 16px;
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
    border-bottom: solid 1px #e5e5e5;
    width: 100%;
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
    border-radius: 4px;
  }

  ${device.down.lg`
    width: 86px;
    height: 86px;
    img {
      border-radius: 2px;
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

const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;

  ${device.down.lg`
    gap: 8px;
  `}
`;

const CandidateNameWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  span {
    font-size: 15px;
    line-height: 23px;
    color: #010203;
  }

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  ${device.down.lg`
    span {
      font-size: 14px;
      line-height: 21px;
    }
  `}
`;

const FavoriteIconWrapper = styled.div`
  position: relative;
  z-index: 2;
`;

const DetailWrapper = styled.div`
  display: flex;
  gap: 4px;

  font-size: 13px;
  font-weight: 400;
  line-height: 19.5px;

  .label {
    color: #64646d;
  }

  .value {
    color: #000000;
  }
`;

const Detail = ({ label, value }) => (
  <DetailWrapper>
    <span className="label">{label}:</span>
    <span className="value">{value}</span>
  </DetailWrapper>
);

const Age = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  ${device.down.lg`
    gap: 12px;
  `}
`;

const JobExtend = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  &.only-desktop {
    ${device.down.lg`
      display: none;
    `}
  }

  &.only-mobile {
    ${device.up.lg`
      display: none;
    `}
  }
`;

const LocationWrapper = styled.div`
  display: flex;
  gap: 8px;

  font-size: 13px;
  font-weight: 400;
  line-height: 19.5px;

  .label {
    color: #64646d;
  }
`;

const LocationItem = styled.span`
  padding: 0 8px;
  border-radius: 4px;
  height: 20px;
  background-color: #ecedef;
  white-space: nowrap;
`;

export const PotentialCandidateItem = ({ item, jobConfig, citiesConfig }) => {
  const [jobName, setJobName] = useState('');
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    if (jobConfig) {
      let jobName = '';
      if (item.job_types?.length === 1) {
        jobName = getJobName(item.job_types[0]);
      } else if (item.job_types?.length > 1) {
        jobName = `${getJobName(item.job_types[0])} và ${
          item.job_types.length - 1
        } ngành nghề khác`;
      }

      setJobName(jobName);
    }
  }, [item, jobConfig]);

  useEffect(() => {
    if (citiesConfig) {
      const locations = item.locations?.map(l => getCityName(l));
      setLocations(locations);
    }
  }, [item, citiesConfig]);

  const getCityName = id => citiesConfig[id]?.name || id;

  const getJobName = id =>
    jobConfig.job_types.find(i => i.id === id)?.name || id;

  return (
    <PotentialCandidateCardWrapper>
      <DesktopWrapper>
        <Cover>
          <img
            className="avatar"
            src={item.avatar || '/images/avatar-default.png'}
            alt="avatar"
          />

          <GoodCandidateBadge>
            <img src="/icons/good-candidate.svg" width={16} height={16} />
            <span>Hồ sơ tốt</span>
          </GoodCandidateBadge>
        </Cover>

        <Content>
          <CandidateNameWrapper>
            <Link href={`${Resources.pages.candidates}/${item.user_id}`}>
              <span className="full-name">{item.full_name}</span>
            </Link>
            <FavoriteIconWrapper>
              <FavoriteCandidateIcon id={item.user_id} />
            </FavoriteIconWrapper>
          </CandidateNameWrapper>

          <Detail label="Ngành nghề" value={jobName} />

          <Age>
            <Detail label="Tuổi" value={item.age} />
            {'-'}
            <Detail label="Ngày cập nhật" value={item.updated} />
          </Age>

          <JobExtend className="only-desktop">
            <LocationWrapper>
              <span className="label">Địa điểm:</span>
              {locations?.map(location => (
                <LocationItem key={location}>{location}</LocationItem>
              ))}
            </LocationWrapper>
          </JobExtend>
        </Content>
      </DesktopWrapper>

      <JobExtend className="only-mobile">
        <LocationWrapper>
          <span className="label">Địa điểm</span>
          {locations?.map(location => (
            <LocationItem key={location}>{location}</LocationItem>
          ))}
        </LocationWrapper>
      </JobExtend>
    </PotentialCandidateCardWrapper>
  );
};
