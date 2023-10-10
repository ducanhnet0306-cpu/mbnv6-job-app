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
import ModalMain from '@/components/listing/filter/modals';
import ModalCandidatesFilter from './modals';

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
  const { setParams, jobConfig } = props;

  const [active, setActive] = useState(false);

  //** Effects */
  //** Functions */
  const openModal = () => {
    setActive(true);
  };

  return (
    <>
      <CandidatesFilterContainer>
        <Container>
          <FilterWrapper>
            <FilterLeft>
              <FilterMain handleClick={openModal} count={0} />
              <FilterSub handleCLick={''} label={''} />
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
          setParams={setParams}
          jobConfig={jobConfig}
        />
      )}
    </>
  );
};

export default CandidatesFilter;
