import { IconContent } from '@/components/common/button/icon/icon-content';
import { ClassifiedItem } from '@/types/listing.types';
import React, { FC } from 'react';
import { getJobTypes } from '@/utils/job-types';
import { getServiceCardAddon, getServiceCardDisplay } from '@/utils/service';
import Link from 'next/link';

import Image from 'next/image';
import {
  BadgeService,
  OrganizationBlock,
  PriceDisplay
} from '@/components/card/common-card';
import { JobConfig } from '@/types/config.types';

interface JobTypesConfig extends JobConfig {
  job_types: [];
}

type ItemProps = {
  item: ClassifiedItem;
  jobConfig?: JobTypesConfig;
  post_listing: string;
  isHiddenPin?: boolean;
};

const SuggestItem: FC<ItemProps> = ({
  item,
  jobConfig,
  post_listing,
  isHiddenPin = true
}) => {
  const serviceDisplay = getServiceCardDisplay(item.service_ids);
  const serviceAddon = getServiceCardAddon(item.service_ids);

  const isPinCard = (serviceDisplay?.isPin && !isHiddenPin) || false;
  const getJobsName = getJobTypes(jobConfig?.job_types || [], item.job_types);

  const orgType = item?.is_partner
    ? 'partner'
    : item?.org_level == 3
    ? 'level3'
    : '';
  const showTreat = item?.benefits?.length > 0 && serviceAddon.hasTreat;
  const borderColor = showTreat ? serviceDisplay.borderColor : '#E3E3E5';
  const hasBadgesService = serviceAddon.badges?.length > 0;

  return (
    <div className="w-[382px] max-lg:w-full h-220px min-h-[20px]">
      <div
        className={`h-[202px] w-full relative cursor-pointer rounded-lg border-[1px] border-solid p-4 hover:shadow-md transition-shadow  group/card`}
        style={{
          borderColor: `${borderColor}`,
          backgroundColor: `${serviceDisplay.background}`
        }}
      >
        <Link
          href={item.url}
          aria-label="link detail"
          className="absolute inset-0 z-[1]"
        />

        {isPinCard && (
          <div className="absolute right-0 top-0 w-12 h-12 flex justify-center items-center">
            <IconContent icon="/icons/32/pin-card.svg" size={32} />
          </div>
        )}

        <div className="relative flex flex-row items-start gap-4 max-lg:mb-2  max-lg:gap-2">
          <div className="flex items-start gap-3 lg:w-auto">
            <div className="flex-shrink-0">
              <div className="relative w-20 h-20 rounded  border-[1px] border-solid border-[#E3E3E5]  flex items-center justify-center p-1">
                {item.company_image ? (
                  <Image
                    alt="logo"
                    width={72}
                    height={72}
                    src={item.company_image}
                    className="rounded "
                    unoptimized={!!item.company_image}
                  />
                ) : (
                  <div className="w-full h-full bg-[#ECEDEF] rounded flex justify-center items-center">
                    <div
                      className="w-[60px] h-[60px] rounded border border-[#E3E3E5] bg-no-repeat "
                      style={{
                        backgroundImage: `url('/images/job-types/jobs-default.png')`,
                        backgroundPosition: `-${item?.icon_pos?.x}px -${item?.icon_pos?.y}px`
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 flex-1 min-w-0 w-full">
            <div className="flex items-center gap-2 flex-wrap flex-row max-lg:flex-col max-lg:items-start">
              <h3
                className={`text-[#000] h-[56px] lg:h-auto min-h-[28px] font-bold max-lg:leading-[28px] text-base line-clamp-2 wrap-anywhere ${
                  isPinCard ? 'pr-6' : ''
                } 
                  ${serviceAddon.isOutstanding ? 'text-[#BF1D28]' : ''}
                  ${!hasBadgesService && isPinCard ? 'max-lg:pr-4' : ''}
                `}
              >
                {hasBadgesService && (
                  <span className="relative inline-flex items-center gap-2 mr-2 align-middle">
                    <BadgeService badges={serviceAddon.badges} />
                  </span>
                )}

                {item.title}
              </h3>
            </div>
            <OrganizationBlock
              orgType={orgType}
              companyName={item.company_name}
            />
          </div>
        </div>

        <div className="w-full flex flex-col gap-3 pt-[12px] max-lg:pt-1">
          <PriceDisplay price={item.price_display} />
          <div className={`flex items-center gap-1 min-w-0 w-full min-h-4`}>
            {getJobsName && (
              <>
                <IconContent icon="/icons/16/job-types.svg" size={16} />
                <span className="truncate text-xs font-normal text-[--gray70]">
                  {getJobsName}
                </span>
              </>
            )}
          </div>

          <div className="w-full flex items-start gap-3">
            <div className="flex-none flex text-xs text-[--gray70] whitespace-nowrap">
              <IconContent
                icon="/icons/16/lock-gray.svg"
                size={16}
                className="mr-1"
              />
              {item.publish_display}
            </div>

            <div className="flex-1 min-w-0 flex items-center gap-1">
              <IconContent icon="/icons/16/location-gray.svg" size={16} />
              <span className="truncate text-xs font-normal text-[--gray70]">
                {item.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuggestItem;
