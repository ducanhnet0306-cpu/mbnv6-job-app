import React, { useEffect, useRef, useState } from 'react';
import {
  FilterContainer,
  FilterLeft,
  FilterMain,
  FilterRight,
  FilterSub,
  FilterWrapper,
  SelectedFilter
} from './style';
import { Container } from '@/components/common';
import { Constant } from '@/resources';
import { categoryServices, locationServices } from '@/services';
import Slider from 'react-slick';
import { FilterModal } from './modals';
import { bodyOverflow } from '@/utils/common';

/** Danh sách filter active không render vì đã thể hiện ở component khác (location, sort). */
const selectedFiltersNotRender = [
  'category_id',
  'subcategory_id',
  'sort',
  'city_id'
];

const getCountRecord = (listFilter, recordFilter) => {
  if (!listFilter.ids.length > 0) return 0;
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
  slidesToShow: 2,
  slidesToScroll: 2,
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
  const { filterConfig, recordFilter, setRecordFilter, resultsFilter } = props;

  const filterRef = useRef();

  const [input, setInput] = useState();
  const [active, setActive] = useState(false);
  const [currentItem, setCurrentItem] = useState({});
  const [options, setOptions] = useState([]);
  const [citiesConfig, setCitiesConfig] = useState([]);
  const [countRecord, setCountRecord] = useState(
    getCountRecord(filterConfig, recordFilter)
  );
  const [openActiveFilter, setOpenActiveFilter] = useState(false);

  /** Effects */
  useEffect(() => {
    lastScrollTop = getYOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () =>
      window.removeEventListener('scroll', handleScroll, { passive: true });
  });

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
  const openModal = (item, input) => {
    setInput(input);
    setActive(true);
    setCurrentItem(item);
  };

  const openSubModal = (item, input) => {
    setInput(input);
    setActive(true);
    setCurrentItem(item);
  };

  const filterItem = filterConfig.ids.map(id => {
    const item = filterConfig.filters[id];

    if (!item.filter) {
      return null;
    }

    return (
      <FilterSub
        key={id}
        handleClick={() => openModal(item, item.input)}
        item={item}
        resultsFilter={resultsFilter}
        filterConfig={filterConfig}
        recordFilter={recordFilter}
      />
    );
  });

  const selectedFilter = [];
  filterConfig.ids.forEach(id => {
    const item = filterConfig.filters[id];
    if (
      recordFilter[item.field] !== undefined &&
      !selectedFiltersNotRender.includes(item.field)
    ) {
      selectedFilter.push(
        <SelectedFilter
          key={id}
          handleClick={() => openSubModal(item, item.input)}
          item={item}
          resultsFilter={resultsFilter}
          filterConfig={filterConfig}
          recordFilter={recordFilter}
          setRecordFilter={setRecordFilter}
        />
      );
    }
  });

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

  // Filter: Auto hide
  const getYOffset = () =>
    window.pageYOffset || document.documentElement.scrollTop;
  let lastScrollTop = 0;
  const handleScroll = () => {
    try {
      let scrollTop = getYOffset();
      filterRef.current.style.top =
        lastScrollTop >= scrollTop || scrollTop <= 110 ? '109px' : '56px';
      lastScrollTop = scrollTop;
    } catch {
      // Catch Error
    }
  };

  return (
    <>
      <FilterContainer>
        <Container>
          <FilterWrapper isGap={selectedFilter.length > 0}>
            <FilterLeft>
              <FilterMain
                count={countRecord}
                handleClick={() => openModal(filterConfig, 'all')}
              />
              {filterItem}
            </FilterLeft>

            <FilterRight>
              <Slider {...settings}>{selectedFilter}</Slider>
            </FilterRight>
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
