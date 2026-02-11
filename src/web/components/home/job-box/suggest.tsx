import { FC, useRef, useState } from 'react';
import { useAppContext } from '@/context';
import ContainerWrapperV3 from '@/components/container-block';
import { Constant, Resources } from '@/resources';
import SliderCustom from '@/components/common/slider-custom';
import SuggestItem from '@/components/common/common-job-item/suggest-item';
import { ClassifiedItem } from '@/types/listing.types';
import { JobConfig } from '@/types/config.types';
import { IconContent } from '@/components/common/button/icon/icon-content';
import { RecruiterItem } from '../recruiter/style';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const limitMobile = 3;
const limitPC = 6;
const slidesToShowPc = 3;
const slidesToShowMobile = 1;

interface JobTypesConfig extends JobConfig {
  job_types: [];
}
interface RecruiterProps {
  title: string;
  items: ClassifiedItem[];
  total?: number;
  jobConfig?: JobTypesConfig;
  typeCard?: string;
  urlNextPage?: string;
}

const JobBoxSuggest: FC<RecruiterProps> = ({
  title,
  items,
  total = 0,
  jobConfig,
  typeCard,
  urlNextPage
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const sliderRef = useRef<any>(null);
  const router = useRouter();

  const currentLimit = isMobile ? limitMobile : limitPC;

  const [index, setIndex] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(0);

  const [listCurrent] = useState<ClassifiedItem[]>(() => {
    if (items?.length > 0) {
      return items.map((item, idx) => ({
        ...item,
        pcOnly: idx >= limitMobile
      }));
    }
    return [];
  });

  if (!listCurrent.length) return null;

  const getUrl = () => {
    let url = urlNextPage || '';
    if (typeCard === 'business') {
      url = `${Resources.pages.listing}?job_sort=${Constant.sort_type_business}`;
    }
    return url;
  };

  const renderTypeCard = (item: ClassifiedItem) => {
    if (typeCard === 'organization-special') {
      return <RecruiterItem key={item.id} {...item} />;
    } else {
      return (
        <SuggestItem
          item={item}
          jobConfig={jobConfig}
          post_listing={Constant.ga.post_list_name.listing}
        />
      );
    }
  };

  const showSlide = isMobile ? listCurrent.length > 3 : listCurrent.length > 6;

  return (
    <>
      <ContainerWrapperV3>
        <div className="w-full bg-[#FFF] rounded-2xl max-lg:rounded-none  ">
          <div className="mb-6 flex items-center justify-between  pt-6 px-6 max-lg:pt-4 max-lg:px-4">
            <h2 className="text-[28px] max-sm:text-[18px] font-bold text-[#003A9B]">
              {title}
            </h2>

            <div className="flex items-center cursor-pointer">
              <Link
                href={getUrl()}
                className="text-[#003A9B] text-base font-normal max-lg:text-xs"
                onClick={e => {
                  e.preventDefault();
                  router.push(getUrl());
                }}
              >
                Xem tất cả
              </Link>
              <IconContent icon="/icons/24/arrow-right-blue.svg" size={24} />
            </div>
          </div>

          {showSlide ? (
            <SliderCustom
              slidesToShow={slidesToShowPc}
              slidesToShowMobile={slidesToShowMobile}
              sliderRef={sliderRef}
              data={listCurrent || []}
              total={listCurrent.length}
              limit={currentLimit}
              rows={isMobile ? 3 : 2}
              index={index}
              setIndex={setIndex}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            >
              {listCurrent.map((item, index) => (
                <div key={`${item.id}-${index}`}>{renderTypeCard(item)}</div>
              ))}
            </SliderCustom>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-6 px-6">
              {listCurrent.map((item, index) => (
                <div key={`${item.id}-${index}`}>{renderTypeCard(item)}</div>
              ))}
            </div>
          )}
        </div>
      </ContainerWrapperV3>
    </>
  );
};

export default JobBoxSuggest;
