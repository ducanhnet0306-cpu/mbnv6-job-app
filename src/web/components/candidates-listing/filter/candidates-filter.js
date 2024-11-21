import { FilterLeft, FilterWrapper } from '@/components/listing/filter/style';
import React, { useEffect, useState } from 'react';
import {
  CandidatesFilterContainer,
  FilterMainCandidate,
  FilterRight,
  FilterSub,
  FilterTitleWrapper,
  SelectedFilter
} from './style';
import ModalCandidatesFilter from './modals';
import ModalCandidateLocation from './modals/location-modal';
import { candidatesFilter } from '../data';
import { useForm } from 'react-hook-form';
import { useAppContext } from '@/context';
import { CandidatesSubFilter } from './modals/sub-modal';
import { bodyOverflow } from '@/utils/common';
import { SortFilterCandidate } from '../style';

const fieldRenderJobTypes = ['job_types'];
const fieldRenderExperience = ['experience'];

const CandidatesFilter = props => {
  const {
    setParams,
    jobFilterConfig,
    params,
    citiesConfig,
    filterConfig,
    sortAll,
    jobConfig
  } = props;

  const {
    handleSubmit,
    setValue,
    getValues,
    register,
    control,
    watch,
    clearErrors,
    reset
  } = useForm({
    mode: 'onBlur'
  });

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const { experience } = params;

  const [currentItem, setCurrentItem] = useState();
  const [itemLocation, setItemLocation] = useState();
  const [active, setActive] = useState(false);
  const [activeSubModal, setActiveSubModal] = useState(false);
  const [activeLocation, setActiveLocation] = useState(false);
  const [typeInput, setTypeInput] = useState('tick');
  const [optionAll, setOptionAll] = useState('Tất cả');
  const [isAll, setIsAll] = useState(false);

  useEffect(() => {
    if (params && Object.keys(params).length > 0) {
      reset({ ...params });
    }
  }, [params]);

  useEffect(() => {
    bodyOverflow(activeSubModal);
    return () => bodyOverflow(false);
  }, [activeSubModal]);

  //** Functions */
  const getLocationValue = () => {
    if (params && Object.keys(params).length > 0) {
      const { city_id = 0, district_id = [] } = params;
      if (district_id.length > 0) {
        const v = district_id.map(v => citiesConfig[v]?.name || '');
        return v.join(', ');
      }

      if (city_id > 0) {
        return citiesConfig[city_id]?.name;
      }
    }

    return '';
  };

  const openModal = () => {
    setActive(true);
  };

  const openModalLocation = item => {
    setItemLocation(item);
    setActiveLocation(true);
  };

  const openSubModal = (item, type, labelAll) => {
    setCurrentItem(item);
    setActiveSubModal(true);
    if (type) {
      setTypeInput(type);
    }

    if (labelAll) {
      setOptionAll(labelAll);
    }
  };

  const onDeleteSelected = item => {
    setParams({ ...params, [item.name]: 0 });
    setValue(item.name, 0);
  };

  const valueInputLocation = getLocationValue();

  const filterLocationItem = filterConfig?.ids.map(id => {
    const item = filterConfig.filters[id];

    if (!item.filter) {
      return null;
    }

    return (
      <FilterSub
        key={id}
        item={item}
        handleCLick={() => openModalLocation(item)}
        value={valueInputLocation}
        defaultValue="Toàn quốc"
        icon="/icons/location-icon-fill-grey.svg"
        count={Array.isArray(params.district_id) && params.district_id.length}
      />
    );
  });

  const filterJobItem = candidatesFilter.map(ele => {
    let jobTypeName = [];
    if (params.job_types && Array.isArray(params.job_types)) {
      jobTypeName = params?.job_types?.map(
        i => jobConfig[ele.name].find(e => e.id == i)?.name
      );
    }

    if (fieldRenderJobTypes.includes(ele.name)) {
      return (
        <FilterSub
          key={ele.id}
          item={ele}
          handleCLick={() => openSubModal(ele, 'checkbox', 'Tất cả ngành nghề')}
          value={jobTypeName.join(', ')}
          defaultValue="Tất cả ngành nghề"
          icon="/icons/job-icon-grey-2.svg"
          count={Array.isArray(params.job_types) && params.job_types.length}
        />
      );
    }
  });

  const filterExperienceItem = candidatesFilter.map(ele => {
    const experienceName = jobFilterConfig[ele.name]?.find(
      v => v.id == experience
    )?.name;
    if (fieldRenderExperience.includes(ele.name)) {
      return (
        <FilterSub
          key={ele.id}
          item={ele}
          handleCLick={() => openSubModal(ele, 'radio', 'Tất cả kinh nghiệm')}
          value={experienceName}
          defaultValue="Tất cả kinh nghiệm"
          icon="/icons/clock-fill-grey-2.svg"
        />
      );
    }
  });

  const selectedFilter = Object.entries(params).map(([key, value]) => {
    const find = jobFilterConfig[key]?.find(ele => ele.id == value);

    const getData = candidatesFilter.find(ele => ele.name == key);

    const item = {
      ...getData
    };

    if (!find) {
      return null;
    }

    if (!isMobile) {
      if (item.name == 'job_types') {
        return null;
      }
    }

    return (
      <SelectedFilter
        label={find}
        item={item}
        key={key}
        handleClick={() => openSubModal(item)}
        onDeleteSelected={onDeleteSelected}
      />
    );
  });

  const getCount = () => {
    let count = 0;
    let newParams = { ...params };

    delete newParams.job_types_group;

    Object.entries(newParams).forEach(([key, value]) => {
      const find = jobFilterConfig[key]?.find(ele => ele.id == value);

      if (
        Array.isArray(value) &&
        value.length > 0 &&
        key != 'district_id' &&
        key != 'sort_types'
      ) {
        count++;
      }

      if (find && key != 'job_types') {
        count++;
      }
    });

    return count;
  };

  return (
    <>
      <CandidatesFilterContainer>
        <FilterTitleWrapper>
          <span className="title">Tìm kiếm ứng viên phù hợp</span>
        </FilterTitleWrapper>

        <FilterWrapper isGap={selectedFilter.length > 0}>
          <FilterLeft>
            <FilterMainCandidate handleClick={openModal} count={getCount()} />
            {filterLocationItem}
            {filterJobItem}
            <div className="pc-only">{filterExperienceItem}</div>
          </FilterLeft>

          <FilterRight>
            <SortFilterCandidate
              flexDirection="row"
              params={params}
              setParams={setParams}
              sortAll={sortAll}
              isMain={true}
              setValue={setValue}
              control={control}
            />
          </FilterRight>
        </FilterWrapper>
      </CandidatesFilterContainer>

      {active && (
        <ModalCandidatesFilter
          isActive={active}
          setIsActive={setActive}
          params={params}
          setParams={setParams}
          jobFilterConfig={jobFilterConfig}
          handleSubmit={handleSubmit}
          setValue={setValue}
          getValues={getValues}
          register={register}
          control={control}
          reset={reset}
          clearErrors={clearErrors}
          sortAll={sortAll}
          jobConfig={jobConfig}
          isAll={isAll}
          setIsAll={setIsAll}
        />
      )}

      {activeLocation && (
        <ModalCandidateLocation
          isActive={activeLocation}
          setIsActive={setActiveLocation}
          params={params}
          setParams={setParams}
          citiesConfig={citiesConfig}
          item={itemLocation}
          handleSubmit={handleSubmit}
          setValue={setValue}
          register={register}
          reset={reset}
          watch={watch}
          control={control}
        />
      )}

      {activeSubModal && (
        <CandidatesSubFilter
          active={activeSubModal}
          setActive={setActiveSubModal}
          jobFilterConfig={jobFilterConfig}
          setValue={setValue}
          getValues={getValues}
          itemActive={currentItem}
          clearErrors={clearErrors}
          params={params}
          setParams={setParams}
          isMain={true}
          titleAll={optionAll}
          typeInput={typeInput}
          jobConfig={jobConfig}
          control={control}
          reset={reset}
          isAll={isAll}
          setIsAll={setIsAll}
        />
      )}
    </>
  );
};

export default CandidatesFilter;
