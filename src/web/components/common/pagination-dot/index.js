import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowLRight,
  ShapeCircleItem,
  SpecialContainer,
  WrapperDot
} from './style';

const maxPages = 80;

const PaginationDot = ({ total = 0, limit = 1, onPageChange }) => {
  // Số trang
  const [paginationNumber, setPaginationNumber] = useState(() =>
    Math.floor(total / limit)
  );
  const [page, setPage] = useState(1);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const pagination = Math.floor(total / limit);
    setPaginationNumber(pagination);
  }, [total, limit]);

  const handleChangePagination = index => {
    if (index !== activeIndex) {
      setActiveIndex(index);
      const offset = index * limit;
      onPageChange(offset, limit);
    }
  };

  const handleNextPagination = () => {
    const newIndex = activeIndex + 1;

    if (newIndex >= 0 && newIndex < paginationNumber && page < maxPages) {
      setActiveIndex(newIndex);
      setPage(newIndex + 1);
      const offset = newIndex * limit;
      onPageChange(offset, limit);
    }
  };

  const handlePrevPagination = () => {
    const newIndex = activeIndex - 1;

    if (newIndex >= 0 && newIndex < paginationNumber) {
      setActiveIndex(newIndex);
      setPage(prev => prev - 1);
      const offset = newIndex * limit;
      onPageChange(offset, limit);
    }
  };

  return (
    <>
      <SpecialContainer>
        <WrapperDot>
          <ArrowLeft onClick={handlePrevPagination} disabled={page == 1} />

          <div className="content">
            {page > 0 ? page : 1}/
            {paginationNumber > maxPages ? maxPages : paginationNumber} Trang
          </div>

          <ArrowLRight
            onClick={handleNextPagination}
            disabled={
              paginationNumber > maxPages
                ? page == maxPages
                : page == paginationNumber
            }
          />
        </WrapperDot>
      </SpecialContainer>
    </>
  );
};

export default PaginationDot;
