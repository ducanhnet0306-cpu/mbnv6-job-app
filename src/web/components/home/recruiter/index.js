import { ContainerV2, SplitLine } from '@/components/common';
import {
  Divider,
  LoadingCard,
  LoadingWrapper,
  RecruiterItem,
  RecruiterTitle,
  RecruiterWrapper,
  RecrutierListWrapper,
  ViewAll
} from './style';
import { useRef, useState } from 'react';
import SliderCustom from '@/components/common/slider-custom';
import { orgServices } from '@/services';
import { useAppContext } from '@/context';
import useWindowSize from '@/hooks/use-window-size';

const limit = 6;
const slidesToShowPc = 6;
const slidesToShowMobile = 2;

const Recruiter = ({ title, items = [], total = 0 }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const sliderRef = useRef(null);
  const { width } = useWindowSize();

  const [organizations, setOrganization] = useState(items);
  const [page, setPage] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchData = async page => {
    const resp = await orgServices.getOrganizations({
      offset: page * limit,
      limit
    });

    if (resp.success) {
      return resp.data.items;
    }
    return [];
  };

  const handleChangePage = async () => {
    setLoading(true);
    const nextPage = page + 1;
    const newData = await fetchData(nextPage);

    if (newData.length > 0) {
      setOrganization([...organizations, ...newData]);
      setPage(nextPage);
      // Đợi cho state cập nhật và re-render
      if (width <= 1225) {
        setTimeout(() => {
          sliderRef.current.slickGoTo(currentIndex + slidesToShowMobile);
        }, 0);
      } else {
        setTimeout(() => {
          sliderRef.current.slickGoTo(currentIndex + slidesToShowPc);
        }, 0);
      }
    }
    setLoading(false);
  };

  const isShowLoading = () => {
    if (loading && width <= 1225 && currentIndex + slidesToShowMobile < total) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <>
      {organizations.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={24} />
          <RecruiterWrapper>
            <ContainerV2>
              <RecrutierListWrapper>
                <RecruiterTitle>
                  <h2 className="title">{title}</h2>
                  <ViewAll>
                    <span>Xem tất cả</span>
                    <img
                      src="/icons/quick-view-blue.svg"
                      width={24}
                      height={24}
                    />
                  </ViewAll>
                </RecruiterTitle>

                <SliderCustom
                  slidesToShow={slidesToShowPc}
                  slidesToScroll={slidesToShowPc}
                  slidesToShowMobile={slidesToShowMobile}
                  slidesToScrollMobile={slidesToShowMobile}
                  appendData={handleChangePage}
                  sliderRef={sliderRef}
                  data={organizations}
                  index={currentIndex}
                  setIndex={setCurrentIndex}
                  total={total}
                >
                  {organizations?.map(item => (
                    <RecruiterItem key={item.id} {...item} />
                  ))}

                  {isShowLoading() && (
                    <LoadingWrapper>
                      {Array(6)
                        .fill(null)
                        .map((_, index) => (
                          <LoadingCard key={index} />
                        ))}
                    </LoadingWrapper>
                  )}
                </SliderCustom>
              </RecrutierListWrapper>
            </ContainerV2>
          </RecruiterWrapper>
        </>
      )}
    </>
  );
};

export default Recruiter;
