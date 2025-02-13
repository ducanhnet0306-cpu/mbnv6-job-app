import { ContainerV2, SplitLine } from '@/components/common';
import {
  Divider,
  LoadingCard,
  LoadingWrapper,
  RecruiterItem,
  RecruiterTitle,
  RecrutierListWrapper,
  ViewAll
} from './style';
import { useRef, useState } from 'react';
import SliderCustom from '@/components/common/slider-custom';
import { orgServices } from '@/services';
import { useAppContext } from '@/context';
import useWindowSize from '@/hooks/use-window-size';

const limitMobile = 3;
const limitPC = 6;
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

  const [organizations, setOrganization] = useState(() => {
    if (items?.length > 0) {
      return items.map((item, index) => ({
        ...item,
        pcOnly: index >= limitMobile
      }));
    }

    return [];
  });
  const [page, setPage] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchData = async page => {
    const resp = await orgServices.getOrganizations({
      offset: page * limitPC,
      limit: limitPC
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

  const getKey = item => `${page}_${item.id}`;

  return (
    <>
      {organizations.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={24} />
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

              <Divider />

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
                  <RecruiterItem key={getKey(item)} {...item} />
                ))}
              </SliderCustom>
            </RecrutierListWrapper>
          </ContainerV2>
        </>
      )}
    </>
  );
};

export default Recruiter;
