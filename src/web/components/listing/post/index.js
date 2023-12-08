import { useEffect, useState } from 'react';
import {
  JobListWrapper,
  JobItem,
  SimilarWrapper,
  SortByWrapper,
  SortByRadioWrapper,
  Radio,
  JobContainer,
  SpecialJobWrapper,
  SpecialJobItem,
  ViewMoreWrapper,
  JobListingContainer,
  JobListing,
  ShrinkSpecialJobItem
} from './style';
import { SplitLine } from '@/components/common';
import { numberWithDots } from '@/utils/common';
import { ViewMoreButton } from '@/components/common/form';
import { SortItems } from '@/utils/listing';
import { Constant } from '@/resources';
import { useAppContext } from '@/context';
import { SidebarDetail } from '../sidebar-detail';
import { classifiedServices } from '@/services';
import { toast } from 'react-toastify';

const SpecialJob = ({
  specials,
  jobConfig,
  onTrackingGA,
  onClick,
  showDetail,
  activeItem
}) =>
  specials?.length > 0 && (
    <>
      <SpecialJobWrapper>
        {specials.map(item => (
          <>
            {showDetail ? (
              <ShrinkSpecialJobItem
                key={item.id}
                item={{ ...item }}
                onTrackingGA={onTrackingGA}
                onClick={onClick}
                isActive={item.id === activeItem?.id}
              />
            ) : (
              <SpecialJobItem
                key={item.id}
                item={{ ...item }}
                jobConfig={jobConfig}
                onTrackingGA={onTrackingGA}
                onClick={onClick}
              />
            )}
          </>
        ))}
      </SpecialJobWrapper>
    </>
  );

const Similar = ({ similars = [], categoryConfig, onTrackingGA }) => {
  const showSimilar = similars.length > 0;
  if (!showSimilar) return null;

  return (
    <SimilarWrapper>
      <h2 className="panel-title">Có thể bạn đang tìm</h2>

      <JobListWrapper>
        {similars.map((item, index) => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit={index < similars.length - 1}
            categoryConfig={categoryConfig}
            onTrackingGA={onTrackingGA}
            post_listing={Constant.ga.post_list_name.similar}
          />
        ))}
      </JobListWrapper>
    </SimilarWrapper>
  );
};

const ListingPosting = ({
  classifieds,
  similars,
  specials,
  total,
  onViewMore,
  loading,
  filterConfig,
  sortBy,
  onChangeSort,
  categoryConfig,
  jobseeker,
  onTrackingGA,
  jobConfig,
  setDetail,
  detail
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [sorts, setSorts] = useState(SortItems);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // useEffect(() => {
  //   if (filterConfig?.filters) {
  //     const sortFieldId = filterConfig?.fields[Constant.filters.field.sort];
  //     if (sortFieldId > 0) {
  //       setSorts(filterConfig.filters[sortFieldId]?.items || []);
  //     }
  //   }
  // }, [filterConfig]);

  const onClickSpecial = item => {
    if (item.id !== detail?.id) {
      onTrackingGA(item, Constant.ga.post_list_name.special);
      getDetail(item.id);
    }
  };

  const onClickJob = item => {
    onTrackingGA(item);
    setDetail(item);
  };

  const getDetail = async id => {
    setLoadingDetail(true);

    const resp = await classifiedServices.getDetail({ id });
    if (resp.success) {
      setDetail(resp.data);
    } else {
      toast.error(resp.error.message);
      setDetail(null);
    }

    setLoadingDetail(false);
  };

  const nextTotal = total - classifieds.length;

  return (
    <JobListingContainer>
      <JobListing showDetail={!!detail}>
        {/* <SortByWrapper>
        <span>Lọc tin theo:</span>
        <SortByRadioWrapper>
          {sorts.map(s => (
            <Radio
              key={s.id}
              id={s.id}
              value={s.id}
              label={s.name}
              checked={sortBy === s.id}
              onCheck={onChangeSort}
            />
          ))}
        </SortByRadioWrapper>
      </SortByWrapper> */}

        <SpecialJob
          specials={specials}
          jobConfig={jobConfig}
          onTrackingGA={onTrackingGA}
          onClick={onClickSpecial}
          showDetail={!!detail}
          activeItem={detail}
        />

        {/* <JobListWrapper>
          {classifieds?.map(item => (
            <JobItem
              key={item.id}
              item={item}
              isUrgent={item.is_urgent}
              hasSplit
              categoryConfig={categoryConfig}
              onTrackingGA={onTrackingGA}
              post_listing={Constant.ga.post_list_name.listing}
            />
          ))}

          {nextTotal > 0 && (
            <ViewMoreWrapper>
              <ViewMoreButton onClick={onViewMore} disabled={loading}>
                {`Xem thêm ${numberWithDots(nextTotal)} tin`}
                {!loading && <img src="/icons/arrow-down-blue.svg" />}
              </ViewMoreButton>
            </ViewMoreWrapper>
          )}
        </JobListWrapper> */}

        <Similar
          similars={similars}
          categoryConfig={categoryConfig}
          onTrackingGA={onTrackingGA}
        />
      </JobListing>

      {!isMobile && detail && (
        <SidebarDetail detail={detail} loading={loadingDetail} />
      )}
    </JobListingContainer>
  );
};

ListingPosting.defaultProps = {
  classifieds: [],
  specials: [],
  similars: []
};

export default ListingPosting;
