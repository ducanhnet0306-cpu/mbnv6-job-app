import React, { Fragment, useState } from 'react';
import {
  CandidatesSuggestionItem,
  CandidatesTabsWrapper,
  ContentNotFound,
  TitleCandidatesTabs,
  TitleCandidatesTabsWrapper
} from '../style';
import { useAppContext } from '@/context';
import { CandidatesMoreList } from '../../style';
import { toastUnimplementFeature } from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import queryString from 'query-string';

const CandidatesSuggestion = ({ citiesConfig, jobConfig, data }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();

  const [heart, setHeart] = useState({ index: 0, isHeart: false });

  const handleSearch = () => {
    toastUnimplementFeature();
  };

  const onHeart = index => {
    // setHeart({
    //   index,
    //   isHeart: !heart.isHeart
    // });
    toastUnimplementFeature();
  };

  const clickMore = () => {
    const params = {
      limit: 20
    };
    router.push({
      pathname: Resources.pages.candidates,
      query: queryString.stringify(params)
    });
  };

  return (
    <CandidatesTabsWrapper>
      <TitleCandidatesTabsWrapper>
        <TitleCandidatesTabs className="candidate">
          Ứng viên
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="job-types">
          Ngành nghề
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="info">Kinh nghiệm</TitleCandidatesTabs>
        <TitleCandidatesTabs className="status">
          Trình độ học vấn
        </TitleCandidatesTabs>
      </TitleCandidatesTabsWrapper>

      {data?.length > 0 ? (
        <>
          {data.map((item, index) => (
            <Fragment key={item.id}>
              <CandidatesSuggestionItem
                item={item}
                isMobile={isMobile}
                index={index}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
                onHeart={() => onHeart(index)}
                heart={heart}
              />
            </Fragment>
          ))}
        </>
      ) : (
        <ContentNotFound onClick={handleSearch} isMobile={isMobile} />
      )}
      {data?.length > 0 && (
        <CandidatesMoreList mobile={isMobile}>
          {!isMobile ? (
            <>
              <Button variant={ButtonVariant.ghost} onClick={clickMore}>
                <span>Hiển thị thêm hồ sơ</span>
                <img src="/icons/quick-view-blue.svg" alt="" />
              </Button>{' '}
            </>
          ) : (
            <button onClick={clickMore}>
              <span>Hiển thị thêm hồ sơ</span>
              <img src="/icons/quick-view-blue.svg" alt="" />
            </button>
          )}
        </CandidatesMoreList>
      )}
    </CandidatesTabsWrapper>
  );
};

export default CandidatesSuggestion;
