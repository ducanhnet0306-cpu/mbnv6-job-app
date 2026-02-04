import { useEffect, useMemo, useState } from 'react';
import { Constant } from '@/resources';
import { categoryServices } from '@/services';
import { RecordFilterItem } from '../client';
import FilterItem from './filter-item';
import {
  FilterConfigItem,
  FiltersData
} from '@/app/(listing)/viec-lam-tot-nhat/page';
import FilterPopupLocation from './filter-popup-location';
import { Config } from '@/types/listing.types';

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
  jobConfig?: Config;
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
  const [openFilterPopup, setOpenFilterPopup] = useState(false);
  const [inputFilter, setInputFilter] = useState('');
  const [currentFilter, setCurrentFilter] = useState({} as FiltersData);
  const [locationLabel, setLocationLabel] = useState('');
  const [jobTypeLabel, setJobTypeLabel] = useState('');

  useEffect(() => {
    if (!recordFilter || Object.keys(recordFilter || {}).length === 0) return;
    if (Object.keys(currentFilter || {}).length === 0) return;

    if (currentFilter.field === 'city_id') {
      const { city_id = 0, district_id = 0 } = recordFilter;
      if (district_id > 0) {
        setLocationLabel(citiesConfig[district_id]?.name);
        return;
      }

      if (city_id > 0) {
        setLocationLabel(citiesConfig[city_id]?.name);
        return;
      }
    }

    if (currentFilter.field === 'job_type') {
      const { job_type = 0 } = recordFilter;
      if (job_type > 0 && jobConfig) {
        const label = jobConfig['job_types'].find(
          (e: { [key: string]: unknown }) => e.id == job_type
        )?.name;
        setJobTypeLabel(label);
        return;
      }
    }
  }, [currentFilter, recordFilter]);

  const onOpenFilter = (item: FiltersData, input: string) => {
    setInputFilter(input);
    setCurrentFilter(item);
    setOpenFilterPopup(true);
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
            handleClick={() => onOpenFilter(item, item.input)}
            item={item}
            filterConfig={filterConfig}
            recordFilter={recordFilter}
            locationLabel={locationLabel}
            jobTypeLabel={jobTypeLabel}
          />
        );
      }
    });

    return renderFilterItems;
  }, [filterConfig, recordFilter]);

  return (
    <div className="flex flex-col lg:flex-row lg:justify-between items-center p-4">
      <div className="flex gap-2 lg:gap-4">{filterItems}</div>
      <div>{/* Sort UI here */}</div>

      {openFilterPopup && (
        <FilterPopupLocation
          setActive={setOpenFilterPopup}
          input={inputFilter}
          setInput={setInputFilter}
          filterConfig={filterConfig}
          recordFilter={recordFilter}
          setRecordFilter={setRecordFilter}
          item={currentFilter}
          apiCodeGetData={apiCodeGetData}
          options={options}
          getLocationName={getLocationName}
        />
      )}
    </div>
  );
};

export default Filters;
