import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { favoritesAll } from "@/utils/favorites";
import { convertURLtoID } from "@/utils/listing";
import { convertObjectToObjectByID, getHash } from "@/utils/common";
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

const boundary = Constant.pagination.boundary;

const _classifieds = {};

const getPages = (page, count) => {
  let arr = [];
  for (let i = 0; i < count; i++) {
    arr.push(--page);
  }
  return arr.reverse();
};

const ListingBase = props => {
  const router = useRouter();
  const { asPath } = router;

  favoritesAll();

  const hashID = convertURLtoID(asPath);
  const hashPath = getHash(asPath);
  const hashPage = Math.max(1, parseInt(hashPath.page || 1));

  const { filterResult, classified, quicklink, specials, seo } = props;

  /* Config */
  const [currentId, setCurrentId] = useState(props.id);

  /* Classified */
  const [classifiedList, setClassifiedList] = useState(classified);
  const [specialList, setSpecialList] = useState(specials);

  const [seoData, setSeoData] = useState(seo);
  const [quickLinks, setQuickLinks] = useState(quicklink);
  const [currentPage, setCurrentPage] = useState(1);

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

  useEffect(() => {
    if (!router.isReady) return;

    const f = resultsFilterList;
    const data = _classifieds[hashID];
    if (hashPage > 1) {
      if (data) {
        setClassifiedList(data);
      } else {
        const delta = hashPage % boundary;
        const count = delta == 0 ? boundary : delta;
        const pages = getPages(hashPage, count);
        getClassifiedWithPage(pages);
      }
    } else {
      if (!data) _classifieds[hashID] = props.classified;
      setClassifiedList(props.classified);
    }

    if (hashPage != currentPage) {
      setCurrentPage(hashPage);
    }
  }, [router]);

  const getClassifiedWithPage = async pages => {
    // let newItems = [];
    // let total = 0;
    // for (const p of pages) {
    //   let res = await classifiedApi.getClassified({
    //     param: convertObjectToParam(recordFilter),
    //     offset: p * Constant.pagination.limit,
    //     limit: Constant.pagination.limit
    //   });
    //   if (res.success) {
    //     newItems = newItems.concat(res.response.items);
    //     total = res.response.total;
    //   }
    // }
    // const data = { total: total, items: newItems };
    // _classifieds[hashID] = data;
    // setClassifiedList(data);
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
