import React, { useMemo } from 'react';
import {
  Badge,
  CandidateInfo,
  CandidateInfoWrapper,
  CandidateWrapper,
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
import {
  CandidatesContent,
  CandidatesWrapper,
  GoodCandidateBadge
} from './style';
import { getCandidatesLocation, getCoverBackgroundColor } from '@/utils/common';
import { AvatarBackground } from '@/components/candidates-listing/sidebar-detail/style';

const RenderCandidatePCView = ({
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

  return (
    <>
      {listRecruiter && listRecruiter.length > 0 ? (
        listRecruiter.map(item => {
          const name = item.full_name.trim().split(' ');
          //Lấy chữ cuối của Tên (name.length - 1)
          const firstLetter = name[name.length - 1].charAt(0);
          const bgColor = useMemo(() => getCoverBackgroundColor(), []);

          return (
            <CandidateWrapper key={item.id} onClick={e => onClickItem(e, item)}>
              <CandidateInfoWrapper>
                <ImageWrapper>
                  {item.avatar ? (
                    <img className="avatar" src={item.avatar} alt="avatar" />
                  ) : (
                    <AvatarBackground bgColor={bgColor}>
                      <span>{firstLetter.toUpperCase()}</span>
                    </AvatarBackground>
                  )}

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

              <ClassifiedWrapper>
                {item.classified_url ? (
                  <>
                    <IconClassified />
                    <ClassifiedContent>
                      <span className="mbn">Muaban.net - </span>
                      <Link href={item.classified_url}>
                        {item.classified_title}
                      </Link>
                    </ClassifiedContent>
                  </>
                ) : (
                  <CandidatesWrapper>
                    <IconClassified />
                    <CandidatesContent>Hồ sơ từ vieclam.net</CandidatesContent>
                  </CandidatesWrapper>
                )}
              </ClassifiedWrapper>

              <JobWrapper>
                <span className="icon"></span>
                <span className="title">{getJobNames(item.job_types)}</span>
              </JobWrapper>

              <Status item={item} />
            </CandidateWrapper>
          );
        })
      ) : (
        <NoData />
      )}
    </>
  );
};

export default RenderCandidatePCView;
