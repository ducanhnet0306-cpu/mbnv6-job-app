import { Container } from '@/components/common';
import { FilterLeft, FilterWrapper } from '@/components/listing/filter/style';
import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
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
import queryString from 'query-string';
import { CandidatesSubFilter } from './modals/sub-modal';
import { bodyOverflow } from '@/utils/common';
import { CandidateTotalView } from '../listing/style';
import { SortFilterCandidate } from '../style';

const fieldRenderJobTypes = ['job_types'];
const fieldRenderExperience = ['experience'];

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
        slidesToShow: 1
      }
    }
  ]
};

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
  const [valueInputLocation, setValueInputLocation] = useState('');
  const [typeInput, setTypeInput] = useState('tick');
  const [optionAll, setOptionAll] = useState('Tất cả');
  const [isAll, setIsAll] = useState(false);

  //** Effects */
  useEffect(() => {
    const hash = queryString.parse(location.hash, {
      parseNumbers: true
    });

    if (hash) {
      reset(hash);
    }
  }, []);

  useEffect(() => {
    bodyOverflow(activeSubModal);
    return () => bodyOverflow(false);
  }, [activeSubModal]);

  //** Functions */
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
        {!isMobile && (
          <FilterTitleWrapper>
            <span className="title">Tìm kiếm ứng viên phù hợp</span>
          </FilterTitleWrapper>
        )}

        <FilterWrapper isGap={selectedFilter.length > 0}>
          <FilterLeft>
            <FilterMainCandidate handleClick={openModal} count={getCount()} />
            {filterLocationItem}
            {filterJobItem}
            {!isMobile && filterExperienceItem}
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
          setValueInputLocation={setValueInputLocation}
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
