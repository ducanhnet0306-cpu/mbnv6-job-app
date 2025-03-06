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

// props total tạm thời chưa sử dụng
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
                sliderRef={sliderRef}
                data={organizations}
                total={organizations.length}
                limit={currentLimit}
                rows={isMobile ? 3 : 2}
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
