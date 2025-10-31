import { Fragment, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { AccountNavigator } from '@/components/account/style';
import ManageListingFilter from './filter';
import {
  Banner,
  BannerCoverWrapper,
  BannerWrapper,
  BoxDescriptionPromotion,
  ButtonClose,
  ManageListingContainer
} from './style';
import { manageServices } from '@/services/manage-services';
import ManageListingList from './list';
import Meta from '../seo/meta';
import { Constant, Resources } from '@/resources';
import { bannerServices, categoryServices, userServices } from '@/services';
import Slider from 'react-slick';
import SlickStyle from '@/styles/slick';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';

const defaultParams = {
  page: 1,
  status_id: 0,
  keyword: '',
  service_id: 0,
  service_ids: [],
  subcategory_id: Constant.catId,
  site_id: Constant.siteId,
  keyword: ''
};

const defaultLimit = 20;

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  variableWidth: true,
  arrows: false,
  swipe: true,
  autoplay: true,
  autoplaySpeed: 5000
};

const ManageListingClassified = ({ filters }) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile },
      user: { account }
    },
    dispatch
  } = useAppContext();

  const [filterTabs, setFilterTabs] = useState([]);
  const [params, setParams] = useState(defaultParams);
  const [classifieds, setClassifieds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    rowPerPage: defaultLimit,
    totalRows: 0
  });
  const [categoryConfig, setCategoryConfig] = useState(null);
  const [banners, setBanners] = useState([]);
  const [showBoxPromotion, setShowBoxPromotion] = useState(false);

  //-------------Effects----------------------
  useEffect(() => {
    getCategoryConfig();
    getBanners();
    getSelf();
  }, []);

  useEffect(() => {
    if (params.keyword) {
      const debouncing = setTimeout(() => {
        getClassifiedStatistic({ ...params, keyword: params.keyword });
      }, 500);

      return () => clearTimeout(debouncing);
    } else {
      getClassifiedStatistic(params);
    }
  }, [params.service_id, params.service_ids, params.keyword]);

  useEffect(() => {
    if (params.keyword) {
      const debouncing = setTimeout(() => {
        getClassifieds({
          ...params,
          limit: defaultLimit,
          keyword: params.keyword
        });
      }, 500);

      return () => clearTimeout(debouncing);
    } else {
      getClassifieds({ ...params, limit: defaultLimit });
    }
  }, [params]);

  useEffect(() => {
    let item = filterTabs.find(e => e.id === params.status_id);
    if (item && item.total) {
      setPagination({ ...pagination, totalRows: item.total });
    }
  }, [params, filterTabs]);

  useEffect(() => {
    setShowBoxPromotion(account?.is_deposit ? false : true);
  }, [account]);

  //-------------Functions----------------------
  const onBack = () => {
    // mobile về home employer.
    router.push(Resources.pages.employer);
  };

  const getCategoryConfig = async () => {
    const resp = await categoryServices.getConfig();
    if (resp.success) {
      setCategoryConfig(resp.data);
    }
  };

  const cleanQueryString = obj => {
    const newObj = { ...obj };
    for (let prop in newObj) {
      if (!newObj[prop] || newObj[prop] == 0) {
        delete newObj[prop];
      }
    }
    return newObj;
  };

  const getClassifiedStatistic = async params => {
    const resp = await manageServices.getClassifiedStatistic(
      cleanQueryString({ ...params, status_id: 0 })
    );
    if (resp.success) {
      const arrMerge = filters.data.tabs.map(tab => {
        const obj = resp.data.find(o => o.status_id === tab.id);
        if (obj) {
          return { ...tab, ...obj };
        }
        return { ...tab, status_id: tab.id, total: 0 };
      });

      arrMerge[0].total = arrMerge
        .map(item => item.total)
        .reduce((a, b) => a + b);

      setFilterTabs(arrMerge);
    } else {
      const arrMerge = filters.data.tabs.map(tab => {
        return { ...tab, status_id: tab.id, total: 0 };
      });

      setFilterTabs(arrMerge);
    }
  };

  const getClassifieds = async params => {
    setLoading(true);
    const resp = await manageServices.getClassifieds(cleanQueryString(params));

    if (resp.success) {
      setClassifieds(resp.data);
    }
    setLoading(false);
  };

  const fetchAfterAction = async (isDelay = false) => {
    const pageNum = params.page ?? 0;
    const offset = pageNum > 1 ? (pageNum - 1) * defaultLimit : 0;
    if (isDelay) {
      setTimeout(async () => {
        await getClassifieds({
          ...params,
          offset: offset,
          limit: defaultLimit
        });
        await getClassifiedStatistic({ ...params });
      }, 7000);
    } else {
      getClassifieds({ ...params, offset: offset, limit: defaultLimit });
      getClassifiedStatistic({ ...params });
    }
  };

  const onPageChange = newPage => {
    getClassifieds({
      ...params,
      offset: (newPage - 1) * defaultLimit,
      limit: defaultLimit,
      page: newPage
    });

    setPagination({ ...pagination, page: newPage });

    window.scroll(0, 0);
  };

  const getBanners = async () => {
    const resp = await bannerServices.getBannerManageListing();

    if (resp.success) {
      setBanners(resp.data);
    }
  };

  // Get thông tin user
  const getSelf = async () => {
    const resp = await userServices.getSelf();
    if (resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
    }
  };

  return (
    <>
      <Meta title="Quản lý tin" />

      <SlickStyle />

      <AccountNavigator
        title="Quản lý tin"
        btnLeft={true}
        btnRight={() => {}}
        onPrev={onBack}
      />

      {!isMobile && (
        <BannerWrapper>
          <Banner>
            <Slider {...settings}>
              {banners.map((item, index) => {
                if (!item || typeof item.url == 'undefined')
                  return <Fragment key={index}></Fragment>;

                return (
                  <BannerCoverWrapper key={item.id || index}>
                    <a
                      href={item.url}
                      target={item.target_blank ? '_blank' : '_self'}
                    >
                      <img src={item.media_url} alt={item.title} />
                    </a>
                  </BannerCoverWrapper>
                );
              })}
            </Slider>
          </Banner>
        </BannerWrapper>
      )}

      <ManageListingContainer>
        <ManageListingFilter
          tabs={filterTabs}
          setParams={setParams}
          params={params}
          pagination={pagination}
          setPagination={setPagination}
        />

        <ManageListingList
          classifieds={classifieds}
          fetchAfterAction={fetchAfterAction}
          pagination={pagination}
          onPageChange={onPageChange}
          loading={loading}
          setLoading={setLoading}
          categoryConfig={categoryConfig}
        />

        {showBoxPromotion && (
          <BoxDescriptionPromotion>
            <ButtonClose onClick={() => setShowBoxPromotion(false)} />
            <span className="content">
              <b>Tặng bạn mới 50% giá trị nạp </b>(tối đa 50.000đ) cho lần nạp
              đầu tiên từ 50.000đ.
            </span>
            <span className="link-deposit">
              <a href={Resources.mbnPages.deposit()} target="_blank">
                Nạp tiền ngay
              </a>
              <img src="/icons/quick-view-blue.svg" alt="" />
            </span>
          </BoxDescriptionPromotion>
        )}
      </ManageListingContainer>
    </>
  );
};

export default ManageListingClassified;
