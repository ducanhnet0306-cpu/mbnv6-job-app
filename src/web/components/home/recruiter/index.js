import { Container, SplitLine } from '@/components/common';
import {
  RecruiterItem,
  RecruiterTitle,
  RecruiterWrapper,
  RecrutierListWrapper
} from './style';
import { useRef, useState } from 'react';
import SliderCustom from '@/components/common/slider-custom';
import { orgServices } from '@/services';

const limit = 6;

const Recruiter = ({ title, items = [], total = 0 }) => {
  const sliderRef = useRef(null);

  const [organizations, setOrganization] = useState(items);
  const [page, setPage] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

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
    const nextPage = page + 1;
    const newData = await fetchData(nextPage);

    if (newData.length > 0) {
      setOrganization([...organizations, ...newData]);
      setPage(nextPage);
      // Đợi cho state cập nhật và re-render
      setTimeout(() => {
        sliderRef.current.slickGoTo(currentIndex + limit);
      }, 0);
    }
  };

  return (
    <>
      {organizations.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={32} />
          <RecruiterWrapper>
            <Container>
              <RecrutierListWrapper>
                <RecruiterTitle>
                  <h2 className="title">{title}</h2>
                </RecruiterTitle>

                <SliderCustom
                  slidesToShow={6}
                  slidesToScroll={6}
                  slidesToShowMobile={2}
                  slidesToScrollMobile={2}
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
                </SliderCustom>
              </RecrutierListWrapper>
            </Container>
          </RecruiterWrapper>
        </>
      )}
    </>
  );
};

export default Recruiter;
