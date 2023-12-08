import React from 'react';
import {
  CandidateMobileViewItemWrapper,
  CandidateMobileViewWrapper,
  CandidatesContent,
  CandidatesWrapper,
  GoodCandidateBadge
} from './style';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import {
  Badge,
  CandidateInfo,
  CandidateInfoWrapper,
  ClassifiedContent,
  ClassifiedWrapper,
  FullName,
  IconClassified,
  ImageWrapper,
  JobWrapper,
  RenderDate,
  Status
} from '../style';
import NoData from '../no-data';
import Link from 'next/link';
import { getCandidatesLocation } from '@/utils/common';
import { Resources } from '@/resources';

const RenderCandidateMobileView = ({
  listRecruiter,
  getJobNames,
  rootDetail,
  citiesConfig,
  trackingClassified,
  trackingSelectCandidate
}) => {
  const onClickItem = (e, item) => {
    if (e.target?.tagName?.toLocaleLowerCase() !== 'a') {
      trackingSelectCandidate(item);
      rootDetail(item.id);
    } else {
      trackingClassified(item);
    }
  };

  const getAvatar = candidate =>
    candidate.avatar || Resources.images.defaultAvatar;

  return (
    <>
      <CandidateMobileViewWrapper>
        {listRecruiter && listRecruiter.length > 0 ? (
          listRecruiter.map(item => (
            <CandidateMobileViewItemWrapper
              key={item.id}
              onClick={e => onClickItem(e, item)}
            >
              <CandidateInfoWrapper>
                <ImageWrapper>
                  <img src={getAvatar(item)} alt="avatar" className="avatar" />

                  {item?.is_satisfied && (
                    <GoodCandidateBadge>
                      <img src="/icons/good-candidate.svg" />
                      <span className="name">Hồ sơ tốt</span>
                    </GoodCandidateBadge>
                  )}
                </ImageWrapper>

                <CandidateInfo>
                  <FullName>{item.full_name}</FullName>
                  <Badge item={item} />
                  <RenderDate
                    item={item}
                    location={getCandidatesLocation(
                      item.locations,
                      citiesConfig
                    )}
                  />
                </CandidateInfo>
              </CandidateInfoWrapper>

              <JobWrapper>
                <span className="icon"></span>
                <span className="title">{getJobNames(item.job_types)}</span>
              </JobWrapper>

              <LineHR />

              {item.classified_url ? (
                <ClassifiedWrapper>
                  <IconClassified />
                  <ClassifiedContent>
                    <span className="mbn">Muaban.net - </span>
                    <Link href={item.classified_url}>
                      {item.classified_title}
                    </Link>
                  </ClassifiedContent>
                </ClassifiedWrapper>
              ) : (
                <CandidatesWrapper>
                  <IconClassified />
                  <CandidatesContent>Hồ sơ từ vieclam.net</CandidatesContent>
                </CandidatesWrapper>
              )}

              <Status item={item} />
            </CandidateMobileViewItemWrapper>
          ))
        ) : (
          <NoData />
        )}
      </CandidateMobileViewWrapper>
    </>
  );
};

export default RenderCandidateMobileView;
