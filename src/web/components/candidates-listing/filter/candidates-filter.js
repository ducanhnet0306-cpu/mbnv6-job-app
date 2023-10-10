import { Container } from '@/components/common';
import {
  FilterLeft,
  FilterMain,
  FilterRight,
  FilterWrapper
} from '@/components/listing/filter/style';
import React, { useState } from 'react';
import Slider from 'react-slick';
import { CandidatesFilterContainer, FilterSub } from './style';
import ModalCandidatesFilter from './modals';
import ModalCandidateLocation from './modals/location-modal';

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

const CandidatesFilter = props => {
  const { setParams, jobConfig, params, citiesConfig, filterConfig } = props;

  const [input, setInput] = useState();
  const [currentItem, setCurrentItem] = useState();
  const [active, setActive] = useState(false);
  const [activeLocation, setActiveLocation] = useState(false);
  const [options, setOptions] = useState([]);
  const [valueCity, setValueCity] = useState('');
  const [valueDistrict, setValueDistrict] = useState('');

  //** Effects */
  //** Functions */
  const openModal = () => {
    setActive(true);
  };

  const openModalLocation = (item, input) => {
    setInput(input);
    setCurrentItem(item);
    setActiveLocation(true);

    console.log('item: ', item);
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
        handleCLick={() => openModalLocation(item, item.input)}
        valueCity={valueCity}
        valueDistrict={valueDistrict}
      />
    );
  });

  return (
    <>
      <CandidatesFilterContainer>
        <Container>
          <FilterWrapper>
            <FilterLeft>
              <FilterMain handleClick={openModal} count={0} />
              {filterLocationItem}
            </FilterLeft>

            <FilterRight>
              <Slider {...settings}></Slider>
            </FilterRight>
          </FilterWrapper>
        </Container>
      </CandidatesFilterContainer>

      {active && (
        <ModalCandidatesFilter
          isActive={active}
          setIsActive={setActive}
          params={params}
          setParams={setParams}
          jobConfig={jobConfig}
        />
      )}

      {activeLocation && (
        <ModalCandidateLocation
          isActive={activeLocation}
          setIsActive={setActiveLocation}
          params={params}
          setParams={setParams}
          citiesConfig={citiesConfig}
          item={currentItem}
          valueCity={valueCity}
          setValueCity={setValueCity}
          valueDistrict={valueDistrict}
          setValueDistrict={setValueDistrict}
        />
      )}
    </>
  );
};

export default CandidatesFilter;
