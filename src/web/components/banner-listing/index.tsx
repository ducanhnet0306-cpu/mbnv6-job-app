import Image from 'next/image';
import React, { FC } from 'react';

export interface BannerData {
  title: {
    name: string;
    color: string;
  };
  description: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  benefits: Array<string>;
  gradient: string;
  backgroundColor: string;
  isSuitable: boolean;
}

interface BestJobBannerProps {
  data?: BannerData;
}

const defaultData: BannerData = {
  title: {
    name: 'Việc làm tốt nhất',
    color: 'text-[#212325]'
  },
  description:
    'Tìm kiếm công việc tốt nhất từ những cơ hội việc làm nổi bật trên Vieclam.net',
  image: {
    src: '/images/banner/banner-best-job.png',
    width: 344,
    height: 200,
    alt: ''
  },
  benefits: ['Phúc lợi tốt', 'Môi trường chuyên nghiệp', 'Cơ hội ổn định'],

  gradient:
    'linear-gradient(339deg, rgba(255,255,255,0) -7.63%, rgba(255,243,198,0.31) 53.86%, #FFEDAB 143.19%)',
  backgroundColor: '#ECFAFF',
  isSuitable: false
};

const BannerListing: FC<BestJobBannerProps> = ({ data = defaultData }) => {
  console.log('data >>', data);

  return (
    <div
      className="w-full lg:h-[200px] relative p-4 lg:px-6 lg:py-8 rounded-ss-2xl rounded-se-2xl"
      style={{
        background: `${data.gradient}, ${data.backgroundColor}`
      }}
    >
      <div
        className={`absolute top-0  hidden lg:flex h-full items-center`}
        style={{
          right: data.isSuitable ? '0px' : '48px'
        }}
      >
        {data.isSuitable && (
          <Image
            src="/images/banner/sub-suitable-job.png"
            width={253}
            height={200}
            alt=""
            quality={100}
            priority
            className="relative"
          />
        )}
        <Image
          src={data.image.src}
          width={data.image.width}
          height={data.image.height}
          alt={data.image.alt}
          quality={100}
          priority
          className={`object-cover ${
            data.isSuitable ? 'absolute right-[20px]' : ''
          }`}
        />
      </div>

      <div className={`flex flex-col gap-2 lg:my-[14px] lg:w-[80%]`}>
        <p
          className={`text-[18px] lg:text-[28px] font-semibold leading-[27px] lg:leading-[42px] ${data.title.color}`}
        >
          {data.title.name}
        </p>
        <p className="text-[12px] leading-[18px] lg:text-[15px] lg:leading-[22.5px] mb-2">
          {data.description}
        </p>
        <div className="flex gap-4 items-center">
          {data.benefits.map((_item, index) => (
            <div key={index} className="flex gap-1 items-center">
              <Image src="/icons/16/verify.svg" width={16} height={16} alt="" />
              <p className="text-[10px] lg:text-[12px] leading-[18px]">
                {_item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BannerListing;
