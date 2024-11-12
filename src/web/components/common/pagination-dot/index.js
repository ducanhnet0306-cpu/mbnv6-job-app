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
  limit = 1,
  onPageChange,
  maxDotAllow = 8,
  loading = false
}) => {
  // Số dots phân trang
  const [paginationNumber, setPaginationNumber] = useState(() =>
    Math.min(Math.floor(total / limit), maxDotAllow)
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const pagination = Math.min(Math.floor(total / limit), maxDotAllow);
    setPaginationNumber(pagination);
  }, [total, limit, maxDotAllow]);

  const handleChangePagination = index => {
    if (index !== activeIndex) {
      setActiveIndex(index);
      const offset = index * limit;
      onPageChange(offset, limit);
    }
  };

  const handleArrowPagination = next => {
    const newIndex = next ? activeIndex + 1 : activeIndex - 1;
    if (newIndex >= 0 && newIndex < paginationNumber) {
      setActiveIndex(newIndex);
      const offset = newIndex * limit;
      onPageChange(offset, limit);
    }
  };

  if (paginationNumber <= 1) {
    return null;
  }

  return (
    <>
      <SpecialContainer>
        <WrapperDot>
          <ArrowLeft
            disabled={activeIndex <= 0 || loading}
            onClick={() => handleArrowPagination()}
          />
          <div className="content-dots">
            {[...Array(paginationNumber)].map((_, index) => (
              <ShapeCircleItem
                key={index}
                onClick={() => handleChangePagination(index)}
                disabled={loading}
              >
                <div className={activeIndex == index ? 'active' : ''}></div>
              </ShapeCircleItem>
            ))}
          </div>

          <ArrowLRight
            disabled={activeIndex >= paginationNumber - 1 || loading}
            onClick={() => handleArrowPagination(true)}
          />
        </WrapperDot>
      </SpecialContainer>
    </>
  );
};

export default PaginationDot;
