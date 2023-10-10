import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import Meta from '../common/seo/meta';
import SlickStyle from '@/styles/slick';
import CandidatesFilter from './filter/candidates-filter';
import { Breadcrumb, Container, SplitLine } from '../common';
import { Constant } from '@/resources';
import { ListingContent, ListingTitleWrapper } from '../listing/style';
import { commonServices } from '@/services';

const CandidatesListing = props => {
  const { jobConfig } = props;
  const router = useRouter();

  const [params, setParams] = useState();

  return (
    <>
      <Meta />

      <SlickStyle />

      <CandidatesFilter jobConfig={jobConfig} setParams={setParams} />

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
