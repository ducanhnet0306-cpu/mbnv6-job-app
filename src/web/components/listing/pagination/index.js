import { useEffect, useState } from 'react';
import { PaginationItem, PaginationWrapper } from './style';
import { useAppContext } from '@/context';

/** Số page liên tiếp PC. */
const maxChainPagePC = 5;
/** Số page liên tiếp Mobile. */
const maxChainMobile = 3;
const maxItemsPC = 7;
const maxItemsMobile = 5;
const dotPage = '...';

const getPCItems = (totalPage, activePage) => {
  let pageId = new Date().getTime();

  if (totalPage <= maxItemsPC) {
    const count = Math.min(totalPage, maxItemsPC);
    return Array(count)
      .fill(0)
      .map((_, index) => ({ id: pageId++, page: index + 1, pcOnly: true }));
  }

  const results = [{ id: pageId++, page: 1, pcOnly: true }];

  if (activePage < maxChainPagePC) {
    results.push(
      ...Array(maxChainPagePC - 1)
        .fill(0)
        .map((_, index) => {
          const page = index + 2;
          return { id: pageId++, page, pcOnly: true };
        })
    );
  }
  if (totalPage >= maxChainPagePC + 2) {
    results.push({ id: pageId++, page: dotPage, isDot: true, pcOnly: true });
  }

  const trailingStartPage = totalPage - maxChainPagePC + 1;

  // Page giữa.
  if (
    totalPage > maxChainPagePC + 3 &&
    maxChainPagePC <= activePage &&
    activePage <= trailingStartPage
  ) {
    const middlePages = [
      { id: pageId++, page: activePage - 1, pcOnly: true },
      { id: pageId++, page: activePage, pcOnly: true },
      { id: pageId++, page: activePage + 1, pcOnly: true }
    ];
    results.push(...middlePages);
    results.push({ id: pageId++, page: dotPage, isDot: true, pcOnly: true });
  }

  // Page cuối.
  if (totalPage > maxChainPagePC + 2 && activePage > trailingStartPage) {
    results.push(
      ...Array(maxChainPagePC - 1)
        .fill(0)
        .map((_, index) => {
          const page = trailingStartPage + index;
          return { id: pageId++, page, pcOnly: true };
        })
    );
  }
  if (totalPage > maxChainPagePC + 2) {
    results.push({ id: pageId++, page: totalPage, pcOnly: true });
  }

  return results;
};

const getMobileItems = (totalPage, activePage) => {
  let pageId = new Date().getTime() + 100;

  if (totalPage <= maxItemsMobile) {
    const count = Math.min(totalPage, maxItemsMobile);
    return Array(count)
      .fill(0)
      .map((_, index) => ({ id: pageId++, page: index + 1, mobileOnly: true }));
  }

  const results = [{ id: pageId++, page: 1, mobileOnly: true }];
  if (activePage < maxItemsMobile) {
    const count = Math.min(maxItemsMobile, totalPage) - 1;
    results.push(
      ...Array(count)
        .fill(0)
        .map((_, index) => {
          const page = index + 2;
          return { id: pageId++, page, mobileOnly: true };
        })
    );
  }
  if (activePage >= maxItemsMobile) {
    results.push({
      id: pageId++,
      page: dotPage,
      isDot: true,
      mobileOnly: true
    });
  }

  // Page cuối.
  if (activePage === totalPage) {
    const trailingStartPage = totalPage - maxChainMobile + 1;
    results.push(
      ...Array(maxChainMobile)
        .fill(0)
        .map((_, index) => ({
          id: pageId++,
          page: trailingStartPage + index,
          mobileOnly: true
        }))
    );
  } else if (activePage >= maxItemsMobile) {
    if (activePage > maxChainMobile - 1) {
      results.push({ id: pageId++, page: activePage - 1, mobileOnly: true });
    }

    results.push({ id: pageId++, page: activePage, mobileOnly: true });

    if (activePage < totalPage) {
      results.push({ id: pageId++, page: activePage + 1, mobileOnly: true });
    }
  }

  return results;
};

const generatePagination = (totalPage, activePage) => {
  const pcItems = getPCItems(totalPage, activePage);
  const mobileItems = getMobileItems(totalPage, activePage);

  return [...pcItems, ...mobileItems];
};

const ListingPagination = ({
  activePage = 1,
  onPageChange = () => void 0,
  totalPage = 0,
  loading,
  wrapperClassName
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [items, setItems] = useState(() =>
    generatePagination(totalPage, activePage)
  );

  useEffect(() => {
    const items = isMobile
      ? getMobileItems(totalPage, activePage)
      : getPCItems(totalPage, activePage);
    setItems(items);
  }, [totalPage, activePage, isMobile]);

  const getClassName = item => {
    const classNames = [];

    if (item.page === activePage) classNames.push('active');

    if (item.isDot) classNames.push('dot');

    if (item.pcOnly) classNames.push('pc-only');
    else if (item.mobileOnly) classNames.push('mobile-only');

    return classNames.join(' ');
  };

  const disablePrev = activePage < 2 || loading;
  const prevIcon = disablePrev
    ? '/icons/arrow-left-dot-disable.svg'
    : '/icons/arrow-left.svg';
  const disableNext = activePage >= totalPage || loading;
  const nextIcon = disableNext
    ? '/icons/arrow-right-dot-disable.svg'
    : '/icons/arrow-right.svg';

  if (totalPage <= 1) return null;

  return (
    <PaginationWrapper className={wrapperClassName}>
      <PaginationItem
        disabled={disablePrev || loading}
        onClick={() => {
          if (!disablePrev) {
            onPageChange(activePage - 1);
          }
        }}
      >
        <img src={prevIcon} width={16} height={16} alt="previous" />
      </PaginationItem>

      {items.map(item => (
        <PaginationItem
          key={item.id}
          disabled={loading}
          className={getClassName(item)}
          onClick={() => {
            if (!item.isDot && item.page !== activePage) {
              onPageChange(item.page);
            }
          }}
        >
          {item.page}
        </PaginationItem>
      ))}

      <PaginationItem
        disabled={disableNext || loading}
        onClick={() => {
          if (!disableNext) {
            onPageChange(activePage + 1);
          }
        }}
      >
        <img src={nextIcon} width={16} height={16} alt="next" />
      </PaginationItem>
    </PaginationWrapper>
  );
};

export default ListingPagination;
