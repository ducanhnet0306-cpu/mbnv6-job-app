import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import {
  CandidatesContentWrapper,
  CandidatesListWrapper,
  CandidatesWrapper,
  PaginationWrapper,
  TitleCandidate,
  TitleCandidatesWrapper,
  TitleWrapper
} from './style';
import { Resources } from '@/resources';
import CandidatesFilter from './filter';
import Pagination from '@/components/common/pagination';
import RenderCandidateMobileView from './views/mobile-view';
import RenderCandidatePCView from './views/pc-view';
import ModalSearchCandidate from './modal/modal-search';
import Modal from '@/components/common/modal';
import { getSelectJobGA } from '@/utils/ga';
import { getCandidateStatus } from '@/utils/common';

const PAGE_LIMIT = 10;

const CandidatesContent = ({
  jobConfig,
  params,
  setParams,
  listRecruiter,
  setListRecruiter,
  pagination,
  onPageChange,
  candidateFilterConfig,
  openSearch,
  setOpenSearch,
  searchValue,
  setSearchValue,
  citiesConfig,
  categoryConfig
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();
  const imageDefault = '/images/potential-candidate-avatar.png';

  const rootDetail = id => {
    router.push(`${Resources.pages.appliedCandidates}/${id}`);
  };

  const handleKeyword = value => {
    let temp = { ...params };
    temp.keyword = value;
    temp.page = 1;
    setParams(temp);
  };

  const getJobNames = (job_types = []) =>
    job_types.map(id => getJobName(id)).join(', ');

  const getJobName = id => jobConfig.job_types.find(i => i.id === id)?.name;

  const handleKeyDown = e => {
    if (e.key == 'Enter') {
      setOpenSearch(false);
    }
  };

  const trackingClassified = item => {
    // const data = getSelectJobGA(item, categoryConfig);
    // dataLayer.push(data);
  };

  const trackingSelectCandidate = item => {
    let location = '';
    if (item.locations && item.locations.length > 0) {
      const city = citiesConfig[item.locations[0]];
      if (city) {
        location =
          city.parent === 0 ? city.name : citiesConfig[city.parent]?.name || '';
      }
    }

    dataLayer.push({
      event: 'select_candidate',
      profile_id: item.user_id,
      location,
      profile_status: getCandidateStatus(item.is_ready, true).name
    });
  };

  if (Object.keys(jobConfig).length == 0) return null;
  return (
    <CandidatesWrapper>
      <CandidatesContentWrapper>
        <TitleWrapper>
          <h4>Quản lý ứng viên</h4>
        </TitleWrapper>

        <CandidatesFilter
          candidateFilterConfig={candidateFilterConfig}
          params={params}
          setParams={setParams}
          handleKeyword={handleKeyword}
          valueInput={searchValue}
          setValueInput={setSearchValue}
        />

        <CandidatesListWrapper>
          <TitleCandidatesWrapper>
            <TitleCandidate className="candidate">Ứng viên</TitleCandidate>
            <TitleCandidate className="classified">Tin đăng</TitleCandidate>
            <TitleCandidate className="job-types">Ngành nghề</TitleCandidate>
            <TitleCandidate className="status">Trạng thái</TitleCandidate>
          </TitleCandidatesWrapper>

          {isMobile ? (
            <>
              <RenderCandidateMobileView
                listRecruiter={listRecruiter}
                imageDefault={imageDefault}
                getJobNames={getJobNames}
                rootDetail={rootDetail}
                citiesConfig={citiesConfig}
                trackingClassified={trackingClassified}
                trackingSelectCandidate={trackingSelectCandidate}
              />
            </>
          ) : (
            <>
              <RenderCandidatePCView
                listRecruiter={listRecruiter}
                imageDefault={imageDefault}
                getJobNames={getJobNames}
                rootDetail={rootDetail}
                citiesConfig={citiesConfig}
                trackingClassified={trackingClassified}
                trackingSelectCandidate={trackingSelectCandidate}
              />
            </>
          )}

          {pagination.totalRows > PAGE_LIMIT && (
            <PaginationWrapper>
              <Pagination
                pagination={{ ...pagination, page: params.page }}
                onPageChange={onPageChange}
              />
            </PaginationWrapper>
          )}
        </CandidatesListWrapper>
      </CandidatesContentWrapper>

      {openSearch && (
        <Modal
          isActive={openSearch}
          setActive={setOpenSearch}
          cssBody={`
            max-width: 522px; 
          `}
          mobileFull={true}
          renderContent={() => {
            return (
              <ModalSearchCandidate
                handleKeyDown={handleKeyDown}
                setOpenSearch={setOpenSearch}
                valueInput={searchValue}
                setValueInput={setSearchValue}
              />
            );
          }}
        />
      )}
    </CandidatesWrapper>
  );
};

export default CandidatesContent;
