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

const RenderCandidatePCView = ({
  listRecruiter,
  imageDefault,
  getJobNames,
  rootDetail,
  citiesConfig
}) => {
  const getCityName = id => citiesConfig[id]?.name;

  const onClickItem = (e, item) => {
    if (e.target?.tagName?.toLocaleLowerCase() !== 'a') {
      rootDetail(item.id);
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
                <RenderDate
                  item={item}
                  location={getCityName(item.city_id || 0)}
                />
              </CandidateInfo>
            </CandidateInfoWrapper>

            <ClassifiedWrapper>
              {item.classified_url && (
                <>
                  <IconClassified />
                  <ClassifiedContent>
                    <span className="mbn">Muaban.net - </span>
                    <Link href={item.classified_url}>
                      {item.classified_title}
                    </Link>
                  </ClassifiedContent>
                </>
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
