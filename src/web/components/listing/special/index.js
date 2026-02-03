import { useAppContext } from '@/context';
import { SpecialWrapper } from './style';

import { ImpressionTrackingWrapper } from '../post/style';
import SortListing from '../sort';

import { Constant } from '@/resources';
import CardItemListing from '@/components/card/card-item';

const SpecialJob = ({
  specials,
  jobConfig,
  onClick,
  showDetail,
  trackingIds,
  isListingSpecial,
  sortValue,
  setSortValue,
  getListingBySort,
  isClassifieds,
  setToggleEmail,
  activeToggleEmail,
  setActiveToggleEmail,
  hasBackground,
  gaContactCall,
  setShowLogin,
  pushApplyGA,
  onApply,
  getDetail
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
                  <CardItemListing
                    item={item}
                    jobConfig={jobConfig}
                    showDetail={showDetail}
                    onClick={onClick}
                    post_listing={Constant.ga.post_list_name.listing}
                    gaContactCall={gaContactCall}
                    setShowLogin={setShowLogin}
                    pushApplyGA={pushApplyGA}
                    onApply={onApply}
                    getDetail={getDetail}
                  />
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
