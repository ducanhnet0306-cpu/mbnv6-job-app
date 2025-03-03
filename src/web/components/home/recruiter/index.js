import { ContainerV2, SplitLine } from '@/components/common';
import {
  Divider,
  RecruiterItem,
  RecruiterTitle,
  RecrutierListWrapper,
  ViewAll
} from './style';
import { useRef, useState } from 'react';
import SliderCustom from '@/components/common/slider-custom';
import { orgServices } from '@/services';
import { useAppContext } from '@/context';
import { useRouter } from 'next/router';

// limit này dùng để hiển thị trong slider
const limitMobile = 3;
const limitPC = 6;
const slidesToShowPc = 3;
const slidesToShowMobile = 1;
// limit này dùng để gọi api
const limit = 18;

const Recruiter = ({ title, items = [], total = 0 }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const sliderRef = useRef(null);
  const router = useRouter();

  const currentLimit = isMobile ? limitMobile : limitPC;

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
  const [loading, setLoading] = useState(false);
  const [index, setIndex] = useState(0);

  const fetchData = async page => {
    const resp = await orgServices.getOrganizations({
      offset: page * limit,
      limit: limit
    });

    if (resp.success) {
      return resp.data.items;
    }
    return [];
  };

  const handleChangePage = async (isNextPage = false) => {
    setLoading(true);
    const nextPage = page + 1;
    const newData = await fetchData(nextPage);

    if (newData.length > 0) {
      setOrganization([...organizations, ...newData]);
      setPage(nextPage);
      if (isNextPage) {
        const slideCount = isMobile ? slidesToShowMobile : slidesToShowPc;
        setTimeout(() => {
          sliderRef.current.slickGoTo(index + slideCount);
        }, 0);
      }
    }
    setLoading(false);
  };

  return (
    <>
      {organizations.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={24} />
          <ContainerV2>
            <RecrutierListWrapper>
              <RecruiterTitle>
                <h2 className="title">{title}</h2>
                <ViewAll onClick={() => router.push('/doanh-nghiep')}>
                  <span>Xem tất cả</span>
                  <img src="/icons/quick-view-blue.svg" alt="" />
                </ViewAll>
              </RecruiterTitle>

              {!isMobile && <Divider />}

              <SliderCustom
                slidesToShow={isMobile ? slidesToShowMobile : slidesToShowPc}
                appendData={handleChangePage}
                sliderRef={sliderRef}
                data={organizations}
                total={total}
                limit={currentLimit}
                rows={isMobile ? 3 : 2}
                loading={loading}
                setIndex={setIndex}
              >
                {organizations?.map(item => (
                  <RecruiterItem key={item.id} {...item} />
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
