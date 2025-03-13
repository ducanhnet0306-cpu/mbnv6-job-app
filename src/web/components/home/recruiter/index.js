import { ContainerV2, SplitLine } from '@/components/common';
import {
  ButtonWrapper,
  Divider,
  RecruiterItem,
  RecruiterTitle,
  RecrutierListWrapper,
  ViewAll
} from './style';
import { useRef, useState } from 'react';
import SliderCustom from '@/components/common/slider-custom';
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

  const [index, setIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [organizations, setOrganization] = useState(() => {
    if (items?.length > 0) {
      return items.map((item, index) => ({
        ...item,
        pcOnly: index >= limitMobile
      }));
    }

    return [];
  });

  const slideCount = organizations.length;

  const totalPagesMobile = Math.ceil(
    slideCount / (slidesToShowMobile * limitMobile)
  );

  const isLastPageMobile = currentPage + 1 === totalPagesMobile;
  return (
    <>
      {organizations.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={24} />
          <ContainerV2>
            <RecrutierListWrapper>
              <RecruiterTitle>
                <h2 className="title">{title}</h2>

                <ButtonWrapper>
                  {index !== 0 ? (
                    <img
                      src="/icons/32/arrow-left-white-bg.svg"
                      alt=""
                      width={24}
                      height={24}
                      onClick={() => sliderRef.current.slickPrev()}
                    />
                  ) : (
                    <img
                      src="/icons/24/arrow-left-white-bg-disabled.svg"
                      alt=""
                      width={24}
                      height={24}
                    />
                  )}

                  {!isLastPageMobile ? (
                    <img
                      src="/icons/32/arrow-right-white-bg.svg"
                      alt=""
                      width={24}
                      height={24}
                      onClick={() => sliderRef.current.slickNext()}
                    />
                  ) : (
                    <img
                      src="/icons/24/arrow-right-white-bg-disabled.svg"
                      alt=""
                      width={24}
                      height={24}
                    />
                  )}
                </ButtonWrapper>
              </RecruiterTitle>

              {!isMobile && <Divider />}

              <SliderCustom
                slidesToShow={slidesToShowPc}
                slidesToShowMobile={slidesToShowMobile}
                sliderRef={sliderRef}
                data={organizations}
                total={organizations.length}
                limit={currentLimit}
                rows={isMobile ? 3 : 2}
                index={index}
                setIndex={setIndex}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              >
                {organizations?.map(item => (
                  <RecruiterItem key={item.id} {...item} />
                ))}
              </SliderCustom>

              <ViewAll href="/doanh-nghiep">
                <span>Xem tất cả doanh nghiệp</span>
                <img src="/icons/24/arrow-right-blue.svg" alt="" />
              </ViewAll>
            </RecrutierListWrapper>
          </ContainerV2>
        </>
      )}
    </>
  );
};

export default Recruiter;
