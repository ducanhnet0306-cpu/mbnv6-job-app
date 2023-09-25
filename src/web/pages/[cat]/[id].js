import { useEffect, useState } from 'react';
import { Constant, Resources } from 'resources';
import Meta from 'components/common/seo/meta';
import { getClassifiedProperties } from 'utils/common';
import SlickStyle from 'styles/slick';
import { loadFavoriteClassifieds } from 'utils/favorites';
import { useRouter } from 'next/router';
import { classifiedServices, getCommonConfig } from '@/services';
import { redirect } from 'next/dist/server/api-utils';
import { Breadcrumb, SplitLine } from '@/components/common';
import PostDetail from '@/components/post-detail';

const Detail = props => {
  loadFavoriteClassifieds();
  const router = useRouter();

  const [detail, setDetail] = useState(props.detail ?? {});

  useEffect(() => {
    if (!router.isReady) return;
    if (detail.id !== props.detail.id) {
      setDetail(props.detail);
    }
  }, [router]);

  const canonical = Resources.url.rootUrl + detail.url;
  const imgDefaultSrc = `${Resources.images.staticUrl}/images/category-${detail.category_id}.png`;
  const preloads = [];
  let firstImg = imgDefaultSrc;
  if (detail.images && detail.images.length > 0) {
    detail.images.slice(0, 1).map(i => {
      firstImg = i.thumb_url.replace(
        /\/images\/thumb-(g?)list\//g,
        '/images/thumb-detail/'
      );
      preloads.push({ desktop: firstImg, mobile: firstImg });
    });
  }

  return (
    <>
      <Meta
        robots={'index,follow'}
        title={detail.title}
        description={detail.summary}
        canonical={canonical}
        og_image={firstImg}
        preloads={preloads}
        fontCss={true}
      />

      <SlickStyle />

      {detail.breadcrumbs && <Breadcrumb data={detail.breadcrumbs} />}

      <PostDetail
        detail={detail}
        similars={props.similar.items}
        categoryConfig={props.categoryConfig}
      />

      <SplitLine heightDesktop={32} heightMobile={18} />
    </>
  );
};

const getClassifiedId = url => {
  var m = url.match(/\d+$/g);
  return m ? parseInt(m[0], 10) : 0;
};

Detail.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: true
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showBack: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Detail.getInitialProps = async ({ res, query }) => {
  // Get common configs.
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  // Classified detail.
  const classified_id = getClassifiedId(query.id);
  let redirectUrl = `${Resources.pages.classified}#classified_id=${classified_id}`;

  const resp = await classifiedServices.getDetail({ id: classified_id });
  if (resp.success) {
    const detail = resp.data;
    let similar = {};
    const similarParams = getClassifiedProperties(detail, []);
    const similarResp = await classifiedServices.getSimilars({
      ...similarParams
    });
    if (similarResp.success) {
      similar = similarResp.data;
      const index = similar.items.findIndex(i => i.id == classified_id);
      if (index > -1) {
        similar.items.splice(index, 1);
      }
      const limit = 4;
      if (similar.items.length > limit) {
        similar.items.splice(limit);
      }
    }

    if (res) {
      res?.setHeader(
        'Cache-Control',
        process.env.NEXT_PUBLIC_CACHE_DETAIL || 'no-cache'
      );
    }

    return {
      similar,
      detail,
      menuConfig,
      footer: commonConfig.footer,
      categoryConfig: commonConfig.categories
    };
  } else if (resp.error && resp.error.url) {
    redirectUrl = resp.error.url;
  }

  // Error redirect
  if (res) {
    redirect(res, 302, redirectUrl);
    res.end();
  } else {
    window.location.replace(redirectUrl);
  }
};

export default Detail;
