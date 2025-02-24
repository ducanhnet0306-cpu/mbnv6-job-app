import { useAppContext } from '@/context';
import React, { useEffect, useRef, useState } from 'react';
import {
  ButtonIndex,
  ButtonNext,
  ButtonPrev,
  PaginationWrapper
} from './style';
import { Constant } from '@/resources';

const Pagination = ({
  pagination,
  onPageChange,
  hasArrowTitle,
  isChangeColor
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [listIndexButton, setListIndexButton] = useState([]);

  const { page, rowPerPage, totalRows } = pagination;
  const totalPages = Math.ceil(totalRows / rowPerPage);
  const currentInfo = useRef({
    totalRows,
    totalPages,
    rowPerPage
  });

  const disableBtnNext = page >= totalPages;
  const disableBtnPrev = page <= 1;

  useEffect(() => {
    if (
      currentInfo.current.totalRows != totalRows ||
      currentInfo.current.totalPages != totalPages ||
      currentInfo.current.rowPerPage != rowPerPage
    ) {
      currentInfo.current = { totalRows, totalPages, rowPerPage };
      setListIndexButton(genPaginationButton(1, totalPages));
    }

    if (listIndexButton.length <= 0 && totalPages > 0) {
      setListIndexButton(genPaginationButton(page, totalPages));
    }
  }, [totalRows, totalPages, rowPerPage]);

  const genPaginationButton = (selectedPage, totalPages) => {
    const remainBtnLeftRight = isMobile ? 2 : 3;
    let rangeWithDots = [1];
    let left = parseFloat(selectedPage) - remainBtnLeftRight;
    let right = parseFloat(selectedPage) + remainBtnLeftRight;
    let isNone = true;

    for (let i = 2; i < totalPages; i++) {
      if (i > left && i < right) {
        rangeWithDots.push(i);
        isNone = true;
      } else if (isNone) {
        rangeWithDots.push('...');
        isNone = false;
      }
    }

    if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const handlePageChange = newPage => {
    if (onPageChange) {
      onPageChange(newPage);
    }

    if (totalPages > 0) {
      setListIndexButton(genPaginationButton(newPage, totalPages));
    }
  };

  const arrowLeft = '/icons/chevron-left.svg';
  const arrowRight = '/icons/chevron-right.svg';

  console.log('page', page);

  return (
    <PaginationWrapper isChangeColor={isChangeColor}>
      <ButtonPrev
        onClick={e => {
          e.preventDefault();
          handlePageChange(page - 1);
        }}
        disabled={disableBtnPrev}
        hasArrowTitle={hasArrowTitle}
      >
        <div className="icon">
          <img src={arrowLeft} alt="arrow" />
        </div>
        {hasArrowTitle && <div className="title">Trang trước</div>}
      </ButtonPrev>

      {listIndexButton &&
        listIndexButton.map((btn, index) => (
          <ButtonIndex
            key={index}
            isActive={btn == page}
            disabled={btn == Constant.pagination.dots || btn == page}
            isChangeColor={isChangeColor}
            onClick={e => {
              e.preventDefault();
              if (btn != Constant.pagination.dots) {
                handlePageChange(btn);
              }
            }}
          >
            {btn}
          </ButtonIndex>
        ))}

      <ButtonNext
        onClick={e => {
          e.preventDefault();
          handlePageChange(page + 1);
        }}
        disabled={disableBtnNext}
        hasArrowTitle={hasArrowTitle}
      >
        {hasArrowTitle && <div className="title">Tiếp theo</div>}
        <div className="icon">
          <img src={arrowRight} alt="arrow" />
        </div>
      </ButtonNext>
    </PaginationWrapper>
  );
};

Pagination.defaultProps = {
  hasArrowTitle: true
};

export default Pagination;
