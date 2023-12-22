import { useAppContext } from '@/context';
import { useRouter } from 'next/router';
import React from 'react';
import {
  CandidatesContentTitle,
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
import { getCandidateGA } from '@/utils/ga';
import Popup, { PopupType } from '@/components/common/popup';
import { CandidateFilterQuick } from './filter/style';
import { configFilterCandidates } from './filter/data';
import { LineGrey } from '@/components/common/jobseeker/style';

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
    dataLayer.push({
      event: 'select_candidate',
      ...getCandidateGA(item, citiesConfig)
    });
  };

  if (Object.keys(jobConfig).length == 0) return null;

  return (
    <CandidatesWrapper>
      <CandidatesContentWrapper>
        <CandidatesContentTitle>
          <TitleWrapper>
            <span>Quản lý ứng viên</span>

            {!isMobile && (
              <CandidateFilterQuick
                list={configFilterCandidates.quick}
                params={params}
                setParams={setParams}
              />
            )}
          </TitleWrapper>

          <CandidatesFilter
            candidateFilterConfig={candidateFilterConfig}
            params={params}
            setParams={setParams}
            handleKeyword={handleKeyword}
            valueInput={searchValue}
            setValueInput={setSearchValue}
          />
        </CandidatesContentTitle>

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
        <Popup
          open
          onClose={() => setOpenSearch(false)}
          type={PopupType.mobileFull}
          body={
            <ModalSearchCandidate
              handleKeyDown={handleKeyDown}
              setOpenSearch={setOpenSearch}
              valueInput={searchValue}
              setValueInput={setSearchValue}
            />
          }
        />
      )}
    </CandidatesWrapper>
  );
};

export default CandidatesContent;
