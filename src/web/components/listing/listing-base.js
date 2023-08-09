import { useEffect, useState } from "react";
import { loadFavoriteClassifieds } from "@/utils/favorites";
import { convertObjectToObjectByID } from "@/utils/common";
import { Breadcrumb, Container, SplitLine } from "../common";
import Meta from "../common/seo/meta";
import SlickStyle from "@/styles/slick";
import {
  ListingContent,
  ListingMain,
  ListingSidebar,
  ListingTitleWrapper
} from "./style";
import { Constant } from "@/resources";
import ClassifiedNote from "./note";
import ListingPosting from "./post";
import ListingQuickLink from "./quicklink";
import SEO from "../common/seo";
import ListingTag from "./tag";
import ListingLink from "./link";
import { NotFoundWrapper } from "./post/style";

const ListingBase = props => {
  loadFavoriteClassifieds();

  const { filterResult, classified, quicklink, specials, seo } = props;

  /* Config */
  const [currentId, setCurrentId] = useState(props.id);

  /* Classified */
  const [classifiedList, setClassifiedList] = useState(classified);
  const [specialList, setSpecialList] = useState(specials);

  const [seoData, setSeoData] = useState(seo);
  const [quickLinks, setQuickLinks] = useState(quicklink);

  /* Record filter */
  const [recordFilter, setRecordFilter] = useState(
    convertObjectToObjectByID(props.filterResult?.filters)
  );
  const [resultsFilterList, setResultsFilterList] = useState(
    filterResult ?? {
      url: "",
      query: "",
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

  const tagId = resultsFilterList?.filters?.tag_id || 0;
  const hasClassified = classifiedList.total > 0;

  const showTags = hasClassified && resultsFilterList.tags?.length > 0;

  const showLinks =
    hasClassified &&
    !showTags &&
    tagId == 0 &&
    resultsFilterList.links?.length > 0;

  if (props.notfound) {
    return renderNotFound();
  }

  return (
    <>
      <Meta {...seoData} />

      <SlickStyle />

      <Container>
        <Breadcrumb
          data={resultsFilterList.breadcrumbs}
          layoutStyle={Constant.layout.style.common}
        />

        <ListingTitleWrapper>
          <h2>{seoData?.title || ""}</h2>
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

            {classifiedList.total === 0 && (
              <ClassifiedNote status="empty" searchTerm={recordFilter.q} />
            )}

            <ListingPosting
              classifieds={classifiedList.items}
              similars={classifiedList.similars}
              specials={specialList.items}
              total={classifiedList.total}
            />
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
  classified: { total: 0, items: [] }
};

const renderNotFound = () => {
  return (
    <NotFoundWrapper>
      <ClassifiedNote status="404" />
    </NotFoundWrapper>
  );
};
export default ListingBase;
