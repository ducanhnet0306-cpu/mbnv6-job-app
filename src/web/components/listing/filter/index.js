import Slider from 'react-slick';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Container } from '@/components/common';
import { Constant } from '@/resources';
import { bodyOverflow } from '@/utils/common';
import { categoryServices, locationServices } from '@/services';
import { FilterModal } from './modals';
import {
  FilterContainer,
  FilterLeft,
  FilterMain,
  FilterSub,
  FilterWrapper,
  SelectedFilter,
  WrapperSlideFilter
} from './style';

/** Danh sách filter active không render vì đã thể hiện ở component khác (location, sort). */
const FILTERS_NOT_RENDER = ['category_id', 'subcategory_id', 'sort', 'city_id'];

const FILTERS_SHOW_INLINE = ['city_id'];

const getCountRecord = (listFilter = {}, recordFilter) => {
  if (!listFilter?.ids?.length > 0) return 0;
  const filters = listFilter.filters;
  let count = 0;
  for (const key in filters) {
    let field = filters[key].field;
    if (field in recordFilter && filters[key].popup) {
      count++;
    }
  }
  return count;
};

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 5,
  variableWidth: true,
  arrows: true,
  swipe: true,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        slidesToScroll: 1,
        slidesToShow: 2
      }
    }
  ]
};

const Filter = props => {
  const {
    filterConfig,
    recordFilter,
    setRecordFilter,
    resultsFilter,
    sortValue,
    hasBackground
  } = props;

  const [input, setInput] = useState();
  const [active, setActive] = useState(false);
  const [currentItem, setCurrentItem] = useState({});
  const [options, setOptions] = useState([]);
  const [citiesConfig, setCitiesConfig] = useState([]);
  const [countRecord, setCountRecord] = useState(() =>
    getCountRecord(filterConfig, recordFilter)
  );

  /** Effects */

  useEffect(() => {
    getCitesConfig();
  }, []);

  useEffect(() => {
    const t = getCountRecord(filterConfig, recordFilter);
    if (t != countRecord) setCountRecord(t);
  }, [filterConfig, recordFilter]);

  useEffect(() => {
    bodyOverflow(active);
    return () => bodyOverflow(false);
  }, [active]);

  /** Functions */
  const openModal = useCallback((item, input) => {
    setInput(input);
    setActive(true);
    setCurrentItem(item);
  }, []);

  const openSubModal = useCallback((item, input) => {
    setInput(input);
    setActive(true);
    setCurrentItem(item);
  }, []);

  const filterItems = useMemo(() => {
    const renderFilterItems = [];

    filterConfig.ids.forEach(id => {
      const item = filterConfig.filters[id];

      if (item.filter && FILTERS_SHOW_INLINE.includes(item.field)) {
        renderFilterItems.push(
          <FilterSub
            key={id}
            handleClick={() => openModal(item, item.input)}
            item={item}
            resultsFilter={resultsFilter}
            filterConfig={filterConfig}
            recordFilter={recordFilter}
          />
        );
      }
    });

    return renderFilterItems;
  }, [filterConfig, resultsFilter, recordFilter]);

  const selectedFilters = useMemo(() => {
    const results = [];

    filterConfig.ids.forEach(id => {
      const item = filterConfig.filters[id];
      if (
        recordFilter[item.field] !== undefined &&
        !FILTERS_NOT_RENDER.includes(item.field)
      ) {
        results.push(
          <SelectedFilter
            key={id}
            handleClick={() => openSubModal(item, item.input)}
            item={item}
            resultsFilter={resultsFilter}
            filterConfig={filterConfig}
            recordFilter={recordFilter}
            setRecordFilter={setRecordFilter}
            sortValue={sortValue}
          />
        );
      }
    });

    return results;
  }, [filterConfig, resultsFilter, recordFilter]);

  const getCitesConfig = async () => {
    const resp = await locationServices.getCities();
    if (resp.success) {
      if (resp.data) {
        setCitiesConfig(resp.data);
      }
      return resp;
    }
    return null;
  };

  const apiCodeGetData = {
    city: (record, item) => {
      if (citiesConfig[0]) {
        let cityItem = [];
        if (item?.field == Constant.filters.field.city) {
          citiesConfig[0].childs.forEach(id => {
            cityItem.push(citiesConfig[id]);
          });
        } else {
          citiesConfig[record.city_id]?.childs.forEach(id => {
            cityItem.push(citiesConfig[id]);
          });
        }
        setOptions(cityItem);
      }
    },
    category: async (record, item) => {
      const resp = await categoryServices.getConfig();
      if (resp.success) {
        let data = resp.data;
        let categoriesItem = [];
        if (item.parent) {
          const parent_id = record[filterConfig.filters[item.parent].field];
          if (data[parent_id]?.childs) {
            data[parent_id].childs.forEach(id => {
              categoriesItem.push(data[id]);
            });
          }
        } else {
          data[0].childs.forEach(id => {
            categoriesItem.push(data[id]);
          });
        }

        setOptions(categoriesItem);
      }
    }
  };

  return (
    <>
      <FilterContainer hasBackground={hasBackground}>
        <Container>
          <FilterWrapper isGap={selectedFilters.length > 0}>
            <FilterLeft>
              <FilterMain
                count={countRecord}
                handleClick={() => openModal(filterConfig, 'all')}
              />
              {filterItems}
            </FilterLeft>

            <WrapperSlideFilter>
              <Slider {...settings}>{selectedFilters}</Slider>
            </WrapperSlideFilter>
          </FilterWrapper>
        </Container>
      </FilterContainer>

      {active && (
        <FilterModal
          key={resultsFilter.key_query}
          isActive={active}
          input={input}
          setInput={setInput}
          setActive={setActive}
          setActiveSubModal={setActive}
          filterConfig={filterConfig}
          recordFilter={recordFilter}
          setRecordFilter={setRecordFilter}
          item={currentItem}
          apiCodeGetData={apiCodeGetData}
          options={options}
          citiesConfig={citiesConfig}
          resultsFilter={resultsFilter}
        />
      )}
    </>
  );
};

export default Filter;
