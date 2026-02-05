import { useMemo, useState } from 'react';
import { Constant } from '@/resources';
import { categoryServices } from '@/services';
import { RecordFilterItem } from '../client';
import FilterItem from './filter-item';
import {
  FilterConfigItem,
  FiltersData,
  JobConfigType
} from '@/app/(listing)/viec-lam-tot-nhat/page';
import FilterPopupLocation from './filter-popup-location';
import FilterPopupJobType from './filter-popup-jobtype';
import SortListing from './sort-listing';

/* ================== TYPES ================== */

export interface ConfigNode {
  id: number;
  name: string;
  childs?: number[];
  [key: string]: unknown;
}

export type ConfigMap = Record<number, ConfigNode>;

export interface FilterItem {
  field?: string;
  parent?: string;
}

export interface RecordData {
  city_id?: number;
  [key: string]: unknown;
}

export interface CategoryResponse {
  success: boolean;
  data: ConfigMap;
}

interface FiltersProps {
  filterConfig: FilterConfigItem;
  recordFilter: RecordFilterItem;
  citiesConfig: ConfigMap;
  setRecordFilter: (record: RecordFilterItem) => void;
  sortValue: number;
  setSortValue: React.Dispatch<React.SetStateAction<number>>;
  jobConfig?: JobConfigType;
}

/* ================== COMPONENT ================== */

const FILTERS_SHOW_INLINE = ['city_id', 'job_type'];

const Filters: React.FC<FiltersProps> = ({
  filterConfig,
  citiesConfig,
  recordFilter,
  setRecordFilter,
  sortValue,
  setSortValue,
  jobConfig
}) => {
  const [options, setOptions] = useState<ConfigNode[]>([]);
  const [openPopupLocation, setOpenPopupLocation] = useState(false);
  const [openPopupJobType, setOpenPopupJobType] = useState(false);
  const [currentFilter, setCurrentFilter] = useState({} as FiltersData);

  const onOpenFilter = (item: FiltersData) => {
    setCurrentFilter(item);
    switch (item.field) {
      case 'city_id':
        setOpenPopupLocation(true);
        break;
      case 'job_type':
        setOpenPopupJobType(true);
      default:
        break;
    }
  };

  const apiCodeGetData: {
    city: (record: RecordData, item: FilterItem) => void;
    category: (record: RecordData, item: FilterItem) => Promise<void>;
  } = {
    city: (record, item) => {
      if (!citiesConfig[0]) return;

      const cityItems: ConfigNode[] = [];

      const rootChildIds =
        item?.field === Constant.filters.field.city
          ? citiesConfig[0].childs
          : citiesConfig[record.city_id as number]?.childs;

      rootChildIds?.forEach((id: number) => {
        if (citiesConfig[id]) {
          cityItems.push(citiesConfig[id]);
        }
      });

      setOptions(cityItems);
    },

    category: async (record, item) => {
      const resp: CategoryResponse = await categoryServices.getConfig();
      if (!resp.success) return;

      const data = resp.data;
      const categoriesItems: ConfigNode[] = [];

      if (item.parent) {
        if (!filterConfig.filters) return;
        const parentField = filterConfig.filters[item.parent]
          .field as keyof RecordData;

        const parentId = record[parentField] as number;

        data[parentId]?.childs?.forEach((id: number) => {
          if (data[id]) {
            categoriesItems.push(data[id]);
          }
        });
      } else {
        data[0]?.childs?.forEach((id: number) => {
          if (data[id]) {
            categoriesItems.push(data[id]);
          }
        });
      }

      setOptions(categoriesItems);
    }
  };

  const getLocationName = (id: number): string => {
    if (!id) return '';
    return citiesConfig[id]?.name || '';
  };

  const filterItems = useMemo(() => {
    const renderFilterItems: any = [];

    filterConfig.ids.forEach((id: number) => {
      if (!filterConfig?.filters) return;
      const item = filterConfig?.filters[id];

      if (FILTERS_SHOW_INLINE.includes(item.field)) {
        renderFilterItems.push(
          <FilterItem
            key={id}
            handleClick={() => onOpenFilter(item)}
            item={item}
            recordFilter={recordFilter}
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
          />
        );
      }
    });

    return renderFilterItems;
  }, [filterConfig, recordFilter]);

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:items-center items-end p-4">
      <div className="flex gap-2 lg:gap-4">{filterItems}</div>
      <SortListing
        recordFilter={recordFilter}
        setRecordFilter={setRecordFilter}
        sortList={jobConfig?.job_sort}
        sortValue={sortValue}
        setSortValue={setSortValue}
      />

      {openPopupLocation && (
        <FilterPopupLocation
          setActive={setOpenPopupLocation}
          filterConfig={filterConfig}
          recordFilter={recordFilter}
          setRecordFilter={setRecordFilter}
          item={currentFilter}
          apiCodeGetData={apiCodeGetData}
          options={options}
          getLocationName={getLocationName}
        />
      )}

      {openPopupJobType && (
        <FilterPopupJobType
          setActive={setOpenPopupJobType}
          apiCodeGetData={apiCodeGetData}
          options={options}
          recordFilter={recordFilter}
          setRecordFilter={setRecordFilter}
          item={currentFilter}
        />
      )}
    </div>
  );
};

export default Filters;
