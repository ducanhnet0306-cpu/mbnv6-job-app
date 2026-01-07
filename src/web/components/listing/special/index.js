import { useAppContext } from '@/context';
import { SpecialWrapper } from './style';
import { ShrinkSpecialJobItem, SpecialJobItemPC } from './pc-item';
import { SpecialJobItemMobile } from './mobile-item';
import { ImpressionTrackingWrapper } from '../post/style';
import SortListing from '../sort';

const SpecialJob = ({
  specials,
  jobConfig,
  onTrackingGA,
  onClick,
  showDetail,
  activeItem,
  categoryConfig,
  isSpecial,
  trackingIds,
  isListingSpecial,
  sortValue,
  setSortValue,
  getListingBySort,
  isClassifieds,
  setToggleEmail,
  activeToggleEmail,
  setActiveToggleEmail,
  hasBackground
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <>
      {specials?.length > 0 && (
        <>
          <SpecialWrapper
            hasBackground={hasBackground}
            isClassifieds={isClassifieds}
          >
            <>
              {isListingSpecial && (
                <SortListing
                  sortList={jobConfig?.job_sort || []}
                  sortValue={sortValue}
                  setSortValue={setSortValue}
                  getListingBySort={getListingBySort}
                  setToggleEmail={setToggleEmail}
                  activeToggleEmail={activeToggleEmail}
                  setActiveToggleEmail={setActiveToggleEmail}
                />
              )}
              {specials.map(item => (
                <ImpressionTrackingWrapper
                  key={item.id}
                  item={item}
                  trackingIds={trackingIds}
                >
                  {isMobile ? (
                    <SpecialJobItemMobile
                      item={{ ...item }}
                      jobConfig={jobConfig}
                      onTrackingGA={onTrackingGA}
                      onClick={onClick}
                    />
                  ) : showDetail ? (
                    <ShrinkSpecialJobItem
                      item={{ ...item }}
                      onTrackingGA={onTrackingGA}
                      onClick={onClick}
                      isActive={item.id === activeItem?.id && isSpecial}
                      hasBackground={hasBackground}
                    />
                  ) : (
                    <SpecialJobItemPC
                      item={{ ...item }}
                      jobConfig={jobConfig}
                      onTrackingGA={onTrackingGA}
                      onClick={onClick}
                    />
                  )}
                </ImpressionTrackingWrapper>
              ))}
            </>
          </SpecialWrapper>
        </>
      )}
    </>
  );
};

export default SpecialJob;
