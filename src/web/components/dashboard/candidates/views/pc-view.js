import React from 'react';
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
import { CandidatesContent, CandidatesWrapper } from './style';

const RenderCandidatePCView = ({
  listRecruiter,
  imageDefault,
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

  const getCity = () => {
    if (listRecruiter.locations) {
      const city = citiesConfig[listRecruiter?.locations[0]];

      if (city?.parent > 0) {
        return citiesConfig[city?.parent]?.name;
      } else {
        return city.name;
      }
    }
  };

  return (
    <>
      {listRecruiter && listRecruiter.length > 0 ? (
        listRecruiter.map(item => (
          <CandidateWrapper key={item.id} onClick={e => onClickItem(e, item)}>
            <CandidateInfoWrapper>
              <ImageWrapper>
                <img src={imageDefault} alt="" />
              </ImageWrapper>

              <CandidateInfo>
                <FullName>{item.full_name}</FullName>
                <Badge item={item} />
                <RenderDate item={item} location={getCity()} />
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
        ))
      ) : (
        <NoData />
      )}
    </>
  );
};

export default RenderCandidatePCView;
