import React from 'react';
import { FilterTabsMobile, ManageListingFilterContainerMobile } from './style';
import { FilterInputs, FilterTabs } from '../desktop/style';
import SelectPopup from '../select-popup';
import InputFilter from '../input-filter';
import Slider from 'react-slick';
import { TabsItem } from '../style';

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 2,
  variableWidth: true,
  arrows: false,
  swipe: true
};

const ManageListingFilterMobile = ({
  tabs,
  filters,
  params,
  setParams,
  pagination,
  setPagination,
  keyWord,
  setKeyWord
}) => {
  return (
    <ManageListingFilterContainerMobile>
      <FilterInputs>
        <SelectPopup
          minWidth={164}
          title="Quản lý dịch vụ"
          data={filters}
          setParams={setParams}
          params={params}
          pagination={pagination}
          setPagination={setPagination}
        />

        <InputFilter minWidth={164} keyWord={keyWord} setKeyWord={setKeyWord} />
      </FilterInputs>

      <FilterTabsMobile>
        <Slider {...settings}>
          {tabs.map(tab => (
            <TabsItem
              key={tab.id}
              item={tab}
              setParams={setParams}
              params={params}
              pagination={pagination}
              setPagination={setPagination}
            />
          ))}
        </Slider>
      </FilterTabsMobile>
    </ManageListingFilterContainerMobile>
  );
};

export default ManageListingFilterMobile;
