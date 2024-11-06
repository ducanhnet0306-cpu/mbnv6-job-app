import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowLRight,
  ShapeCircleItem,
  SpecialContainer,
  WrapperDot
} from './style';

const PaginationDot = ({
  total = 0,
  limit,
  onViewMore,
  maxDotAllow,
  loading
}) => {
  // Số dots phân trang
  const [paginationNumber, setPaginationNumber] = useState(0);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const pagination = Math.min(Math.floor(total / limit), maxDotAllow);
    setPaginationNumber(pagination);
  }, [total, limit, maxDotAllow]);

  const handleChangePagination = index => {
    if (index !== activeIndex) {
      setActiveIndex(index);
      const offset = index * limit;
      onViewMore(offset, limit);
    }
  };

  const handleArrowPagination = next => {
    const newIndex = next ? activeIndex + 1 : activeIndex - 1;
    if (newIndex >= 0 && newIndex < paginationNumber) {
      setActiveIndex(newIndex);
      const offset = newIndex * limit;
      onViewMore(offset, limit);
    }
  };

  if (paginationNumber <= 1) {
    return <></>;
  }

  return (
    <>
      <SpecialContainer loading={loading}>
        <WrapperDot>
          <ArrowLeft
            disable={activeIndex <= 0}
            onClick={() => handleArrowPagination()}
          />
          <div className="content-dots">
            {[...Array(paginationNumber)].map((_, index) => (
              <ShapeCircleItem
                key={index}
                onClick={() => handleChangePagination(index)}
                disable={activeIndex == index}
              >
                <div className={activeIndex == index && 'active'}></div>
              </ShapeCircleItem>
            ))}
          </div>

          <ArrowLRight
            disable={activeIndex >= paginationNumber - 1}
            onClick={() => handleArrowPagination(true)}
          />
        </WrapperDot>
      </SpecialContainer>
    </>
  );
};

PaginationDot.defaultProps = {
  //Hiển thị tối đa
  maxDotAllow: 8
};

export default PaginationDot;
