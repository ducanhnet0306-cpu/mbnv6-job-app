'use client';

import { useEffect, useRef, useState } from 'react';
import { Resources } from '@/resources';
import Meta from '@/components/common/seo/meta';
import { Breadcrumb, SplitLine } from '@/components/common';
import PostDetail from '@/components/post-detail';
import SlickStyle from '@/styles/slick';

import { useAppContext } from '@/context';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { gaPostItemEvent } from '@/utils/ga';
import { gaPageView } from '@/utils/ga-pageview';
import { trackingView } from '@/utils/listing';

export default function DetailClient(props) {
  const { detail } = props;
  const [openTooltip, setOpenTooltip] = useState(false);
  const refTooltip = useRef(null);

  const {
    state: {
      user: { self, jobseeker }
    }
  } = useAppContext();

  useOnClickOutside(refTooltip, () => setOpenTooltip(false));

  useEffect(() => {
    gaPageView('Post-Detail', null, self);
  }, []);

  useEffect(() => {
    if (!detail?.id) return;

    gaPostItemEvent(
      'view_job',
      props.categoryConfig,
      detail,
      null,
      self,
      jobseeker
    );

    trackingView(detail.id, detail.user_id);
  }, [detail]);

  const canonical = Resources.url.rootUrl + detail.url;
  const firstImg = detail.images?.[0]?.thumb_url || Resources.images.og_image;

  return (
    <>
      <Meta
        title={detail.title}
        description={detail.summary}
        canonical={canonical}
        og_image={firstImg}
        robots="index,follow"
      />

      <SlickStyle />

      {detail.breadcrumbs && <Breadcrumb data={detail.breadcrumbs} />}

      <PostDetail
        detail={detail}
        similars={props.similar.items}
        categoryConfig={props.categoryConfig}
        citiesConfig={props.citiesConfig}
        jobConfig={props.jobConfig}
        refTooltip={refTooltip}
        openTooltip={openTooltip}
      />

      <SplitLine heightDesktop={32} heightMobile={18} />
    </>
  );
}
