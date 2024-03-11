import React from 'react';
import {
  FilterContentContainer,
  FilterInputs,
  FilterTabs,
  ManageListingFilterContainer,
  TitleFilter
} from './style';
import { TabsItem } from '../style';
import SelectPopup from '../select-popup';
import InputFilter from '../input-filter';

const ManageListingFilterPC = ({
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
    <ManageListingFilterContainer>
      <TitleFilter>Quản lý tin tuyển dụng</TitleFilter>

      <FilterContentContainer>
        <FilterTabs>
          {tabs &&
            tabs.map(tab => (
              <TabsItem
                key={tab.id}
                item={tab}
                setParams={setParams}
                params={params}
                pagination={pagination}
                setPagination={setPagination}
              />
            ))}
        </FilterTabs>

        <FilterInputs>
          <SelectPopup
            minWidth={220}
            title="Quản lý dịch vụ"
            data={filters}
            setParams={setParams}
            params={params}
            pagination={pagination}
            setPagination={setPagination}
          />

          <InputFilter
            minWidth={220}
            keyWord={keyWord}
            setKeyWord={setKeyWord}
          />
        </FilterInputs>
      </FilterContentContainer>
    </ManageListingFilterContainer>
  );
};

export default ManageListingFilterPC;
