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

const ManageListingFilterPC = ({ tabs, filters }) => {
  return (
    <ManageListingFilterContainer>
      <TitleFilter>Quản lý tin tuyển dụng</TitleFilter>

      <FilterContentContainer>
        <FilterTabs>
          {tabs.map(tab => (
            <TabsItem item={tab} />
          ))}
        </FilterTabs>

        <FilterInputs>
          <SelectPopup
            minWidth={220}
            title="Quản lý dịch vụ"
            data={filters.services}
          />

          <InputFilter minWidth={220} />
        </FilterInputs>
      </FilterContentContainer>
    </ManageListingFilterContainer>
  );
};

export default ManageListingFilterPC;
