import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import Meta from '../common/seo/meta';
import SlickStyle from '@/styles/slick';
import CandidatesFilter from './filter/candidates-filter';
import { Breadcrumb, Container, SplitLine } from '../common';
import { Constant } from '@/resources';
import { ListingContent, ListingTitleWrapper } from '../listing/style';
import { convertObjectToObjectByID } from '@/utils/common';

const CandidatesListing = props => {
  const { jobConfig, citiesConfig, filterConfig, filterValues } = props;
  const router = useRouter();

  const [currentId, setCurrentId] = useState(props.id);
  const [params, setParams] = useState();
  const [filters, setFilters] = useState(
    convertObjectToObjectByID(filterValues?.filters)
  );
  const [currentFilterValues, setCurrentFilterValues] = useState(
    filterValues ?? {
      url: '',
      query: '',
      filters: {},
      links: [],
      breadcrumbs: []
    }
  );

  useEffect(() => {
    if (props.id && props.id !== currentId) {
      setFilters(convertObjectToObjectByID(filterValues?.filters));
      setCurrentFilterValues(filterValues);
    }
  }, [props.id]);

  return (
    <>
      <Meta />

      <SlickStyle />

      <CandidatesFilter
        jobConfig={jobConfig}
        setParams={setParams}
        params={params}
        citiesConfig={citiesConfig}
        filterConfig={filterConfig}
        resultsFilter={currentFilterValues}
        recordFilter={filters}
      />

      <Container>
        <Breadcrumb
          data={[
            { url: '/', name: 'Trang chủ' },
            { url: '/candidates', name: 'Hồ sơ ứng viên' }
          ]}
          layoutStyle={Constant.layout.style.common}
        />

        <ListingTitleWrapper>
          <h2>Việc làm bán hàng</h2>
        </ListingTitleWrapper>

        <SplitLine heightMobile={12} heightDesktop={18} />

        <ListingContent></ListingContent>
      </Container>
    </>
  );
};

export default CandidatesListing;
