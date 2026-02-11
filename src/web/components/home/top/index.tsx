import React, { FC, MouseEventHandler, useMemo, useState } from 'react';
import Banner from '@/components/home/banner';
import SearchHome from '@/components/home/search/top-search';
import { IconContent } from '@/components/common/button/icon/icon-content';
import { LinkItem, PopularSearch } from '@/types/link.types';
import { numberWithDots } from '@/utils/common';
import { BannerData } from '@/types/seo.types';
import { CitiesConfig } from '@/types/config.types';
import Link from 'next/link';
import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import { useRouter } from 'next/navigation';
import { pushDataLayer } from '@/utils/data-layer';

type TopContentProps = {
  banners?: BannerData[];
  quickJobs: LinkItem[];
  citiesConfig: CitiesConfig;
  popularSearches: PopularSearch[];
  setOpenLogin: Function;
  setStep: Function;
  setReturnUrl: Function;
};

const TopHomeContent: FC<TopContentProps> = ({
  banners,
  quickJobs,
  citiesConfig,
  popularSearches,
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  return (
    <div
      className="w-full py-6 bg-no-repeat bg-center bg-cover"
      style={{
        backgroundImage: `
       url('/images/home-search/home-top.png')
     `
      }}
    >
      <div className="w-full flex flex-col gap-4 max-w-[1240px] mx-auto max-xl:px-4 max-xl:w-full max-xl:mx-0 max-xl:max-w-full">
        <div className="w-full text-center text-[#1436AF] text-[27px] max-lg:text-base leading-[42px] font-bold">
          Việc tìm đúng người, Người tìm đúng việc
        </div>
        <SearchHome
          citiesConfig={citiesConfig}
          popularSearches={popularSearches}
        />
        <MainSection
          quickJobs={quickJobs}
          banners={banners || []}
          setOpenLogin={setOpenLogin}
          setStep={setStep}
          setReturnUrl={setReturnUrl}
        />
      </div>
    </div>
  );
};

export default TopHomeContent;

const MainSection = ({
  quickJobs,
  banners,
  setOpenLogin,
  setStep,
  setReturnUrl
}: {
  quickJobs: LinkItem[];
  banners: BannerData[];
  setOpenLogin: Function;
  setStep: Function;
  setReturnUrl: Function;
}) => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();
  const router = useRouter();

  const pushClickCreateProfileGA = () => {
    pushDataLayer({
      event: 'click_create_profile',
      user_id: self?.id ?? null
    });
  };
  const onCreate = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(
        `${Resources.pages.createJobseeker}?code=jobseeker&is_reader=true`
      );
    } else {
      router.push(
        `${Resources.pages.createJobseeker}?code=jobseeker&is_reader=true`
      );
    }
    pushClickCreateProfileGA();
  };

  const onPosting = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(Resources.pages.postingFlow);
    } else {
      router.push(Resources.pages.postingFlow);
    }
  };

  return (
    <div className="flex w-full gap-2 max-lg:flex-col">
      <div className="flex-1 min-w-0">
        <JobCategory items={quickJobs} itemsPerPage={5} />
      </div>
      <div className="flex-shrink-0 w-[720px] h-[324px] max-[752px]:h-[148px] max-lg:w-full">
        <Banner items={banners} />
      </div>
      <div className="hidden min-[1200px]:flex flex-shrink-0 w-[176px] flex-col gap-4  ">
        <ActionCard
          title="Tạo hồ sơ tìm việc"
          desc="Chuyên nghiệp, dễ dàng"
          onClick={onCreate}
          imgSrc="/images/home-search/card-create.png"
          href={`${Resources.pages.createJobseeker}?code=jobseeker&is_reader=true`}
        />
        <ActionCard
          title="Đăng tin tuyển dụng"
          desc="Hoàn toàn miễn phí"
          onClick={onPosting}
          imgSrc="/images/home-search/card-posting.png"
          href={Resources.pages.postingFlow}
        />
      </div>
    </div>
  );
};

interface JobCategoryProps {
  items: Array<LinkItem>;
  itemsPerPage?: number;
}

const JobCategory = ({ items, itemsPerPage = 5 }: JobCategoryProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(items.length / itemsPerPage);
  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return items.slice(startIndex, endIndex);
  }, [items, currentPage, itemsPerPage]);

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-sm pt-4 pb-2">
      <h3 className="px-4 font-bold mb-2 text-base leading-[20px]">
        Việc theo ngành nghề
      </h3>
      <>
        <ul className="flex w-full flex-col gap-2 min-h-[232px]">
          {items?.length > 0 ? (
            currentItems.map(item => (
              <Link href={item.url} key={item.id}>
                <li className="h-[40px] flex items-center justify-between border-t border-solid border-[#e4e4e47f] px-4 py-1 hover:text-[#003A9B] cursor-pointer">
                  <div className=" flex flex-1 items-center justify-between ">
                    <div className="w-8 h-8 flex justify-center items-center flex-shrink-0">
                      <div
                        className="w-full h-full bg-no-repeat bg-center"
                        style={{
                          backgroundImage: `url('/images/job-types/jobs-home.png')`,
                          backgroundPosition: item.icon_pos
                            ? `-${item.icon_pos.x}px -${item.icon_pos.y}px`
                            : '-15px -15px'
                        }}
                      />
                    </div>

                    <div className="flex-1 items-start ml-1 line-clamp-1 text-sm font-normal">
                      {item.name}
                      {item?.hot && (
                        <span className="px-[6px] py-[2px] text-[10px] bg-[#F60011] font-bold text-[#FFF] ml-2 rounded ">
                          Hot
                        </span>
                      )}
                    </div>
                  </div>
                  {item.total && (
                    <span className="text-xs text-[#A9A9A9] font-normal flex-shrink-0">
                      ({numberWithDots(item.total)} việc làm)
                    </span>
                  )}
                </li>
              </Link>
            ))
          ) : (
            <span className="text-xs text-[#A9A9A9] font-normal px-4 ">
              Không có dữ liệu
            </span>
          )}
        </ul>

        <>
          <div className="w-full h-[1px] my-2 bg-[#e4e4e47f]" />
          <div className="w-full px-4 h-6 flex items-center justify-between  border-t border-gray-100">
            {items?.length > 0 && (
              <>
                <div className="text-[--cement-default] text-sm font-normal">
                  {currentPage}/{totalPages}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handlePrevious}
                    disabled={currentPage === 1}
                    className="flex items-center justify-center w-6 h-6 rounded-full bg-[#ECF6FE]
                   disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-[#F4F3F6] transition-all"
                    aria-label="Previous page"
                  >
                    <IconContent
                      icon="/icons/20/arrow-black-left.svg"
                      size={20}
                    />
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    className="flex items-center justify-center w-6 h-6 rounded-full bg-[#ECF6FE] disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-[#F4F3F6] transition-all"
                    aria-label="Next page"
                  >
                    <IconContent
                      icon="/icons/20/arrow-black-left.svg"
                      size={20}
                      className="rotate-180"
                    />
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      </>
    </div>
  );
};

const ActionCard = ({
  title,
  desc,
  onClick,
  imgSrc,
  href
}: {
  title: string;
  desc: string;
  onClick: MouseEventHandler;
  imgSrc: string;
  href: string;
}) => {
  return (
    <Link
      href={href}
      className="w-full h-[154px] flex flex-col items-start rounded-xl gap-1 p-4 bg-no-repeat cursor-pointer"
      style={{
        backgroundImage: `
        url('/images/home-search/background-card.png')
      `
      }}
      onClick={onClick}
    >
      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-semibold">{title}</h4>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>

      <div className="h-[84px] w-[84px]">
        <img src={imgSrc} alt="" />
      </div>
    </Link>
  );
};
