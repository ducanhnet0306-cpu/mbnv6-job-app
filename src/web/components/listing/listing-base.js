import { useEffect, useState } from 'react';
import { loadFavoriteClassifieds } from '@/utils/favorites';
import { Breadcrumb, Container, SplitLine } from '../common';
import Meta from '../common/seo/meta';
import SlickStyle from '@/styles/slick';
import {
  ListingContent,
  ListingMain,
  ListingSidebar,
  ListingTitleWrapper
} from './style';
import { Constant } from '@/resources';
import ClassifiedNote from './note';
import ListingPosting, { Similar, SpecialJob } from './post';
import ListingQuickLink from './quicklink';
import SEO from '../common/seo';
import ListingTag from './tag';
import ListingLink from './link';
import Filter from './filter';
import { convertObjectToObjectByID } from '@/utils/common';

const ListingBase = props => {
  loadFavoriteClassifieds();

  const { filterResult, classified, quicklink, specials, seo, filterConfig } =
    props;

  /* Config */
  const [currentId, setCurrentId] = useState(props.id);

  /* Classified */
  const [classifiedList, setClassifiedList] = useState(classified);
  const [specialList, setSpecialList] = useState(specials);

  const [seoData, setSeoData] = useState(seo);
  const [quickLinks, setQuickLinks] = useState(quicklink);

  /* Record filter */
  const [recordFilter, setRecordFilter] = useState(
    convertObjectToObjectByID(filterResult?.filters)
  );
  const [resultsFilterList, setResultsFilterList] = useState(
    filterResult ?? {
      url: '',
      query: '',
      filters: {},
      links: [],
      breadcrumbs: []
    }
  );

  useEffect(() => {
    if (props.id === currentId) return;
    setCurrentId(props.id);
    setClassifiedList(classified);
    setSpecialList(specials);
    setSeoData(seo);
    setQuickLinks(quicklink);

    setRecordFilter(convertObjectToObjectByID(filterResult.filters));
    setResultsFilterList(filterResult);
  }, [props.id]);

  const onFilterChanged = async f => {
    setRecordFilter(f);
  };

  const tagId = resultsFilterList?.filters?.tag_id || 0;
  const hasClassified = classifiedList.total > 0;

  const showTags = hasClassified && resultsFilterList.tags?.length > 0;

  const showLinks =
    hasClassified &&
    !showTags &&
    tagId == 0 &&
    resultsFilterList.links?.length > 0;

  if (props.notfound) {
    return (
      <Container>
        <ClassifiedNote status="404" />
      </Container>
    );
  }

  const empty = classifiedList.items.length === 0;

  return (
    <>
      <Meta {...seoData} />

      <SlickStyle />

      <Filter
        filterConfig={filterConfig}
        recordFilter={recordFilter}
        setRecordFilter={onFilterChanged}
        resultsFilter={resultsFilterList}
      />

      <Container>
        <Breadcrumb
          data={resultsFilterList.breadcrumbs}
          layoutStyle={Constant.layout.style.common}
        />

        <ListingTitleWrapper>
          <h2>{seoData?.title || ''}</h2>
        </ListingTitleWrapper>

        <SplitLine heightMobile={12} heightDesktop={18} />

        <ListingContent>
          <ListingMain>
            {showTags && <ListingTag items={resultsFilterList.tags} />}

            {showLinks && (
              <ListingLink
                items={resultsFilterList.links}
                filters={resultsFilterList.filters}
              />
            )}

            {empty ? (
              <>
                <ClassifiedNote status="empty" />
                <SpecialJob specials={specialList.items} />
                <Similar similars={classifiedList.similars} />
              </>
            ) : (
              <>
                <ListingPosting
                  classifieds={classifiedList.items}
                  similars={classifiedList.similars}
                  specials={specialList.items}
                  total={classifiedList.total}
                />
              </>
            )}
          </ListingMain>

          <ListingSidebar>
            <ListingQuickLink quicklink={quickLinks} />
          </ListingSidebar>
        </ListingContent>

        <SplitLine heightMobile={12} heightDesktop={22} />

        <SEO data={seoData} />

        <SplitLine heightMobile={14} heightDesktop={30} />
      </Container>
    </>
  );
};

ListingBase.defaultProps = {
  classified: { total: 0, items: [] },
  specials: { total: 0, items: [] }
};

export default ListingBase;
