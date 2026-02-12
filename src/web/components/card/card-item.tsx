import { IconContent } from '@/components/common/button/icon/icon-content';
import { ClassifiedItem } from '@/types/listing.types';
import React, { FC, useEffect, useState } from 'react';
import { getJobTypes } from '@/utils/job-types';
import { getServiceCardAddon, getServiceCardDisplay } from '@/utils/service';
import Link from 'next/link';
import { useAppContext } from '@/context';
import { toast } from 'react-toastify';
import { Constant } from '@/resources';
import { getEncryptedPhone } from '@/utils/detail';
import { trackingContact } from '@/utils/listing';
import { copyToClipboard } from '@/utils/common';
import {
  BadgeService,
  BluerServiceIsExpired,
  OrganizationBlock,
  PriceDisplay,
  TooltipCopy
} from './common-card';
import Image from 'next/image';
import { JobConfigType } from '@/app/(listing)/viec-lam-tot-nhat/page';

type ItemProps = {
  item: ClassifiedItem;
  jobConfig?: JobConfigType;
  showDetail: boolean;
  onClick: Function;
  post_listing: string;
  gaContactCall: Function;
  setShowLogin: Function;
  pushApplyGA: Function;
  onApply: Function;
  getDetail: Function;
  isHiddenQuickView?: boolean;
  isActive?: boolean;
};

const CardItemListing: FC<ItemProps> = ({
  item,
  jobConfig,
  showDetail,
  onClick,
  post_listing,
  gaContactCall,
  setShowLogin,
  pushApplyGA,
  onApply,
  getDetail,
  isHiddenQuickView = false,
  isActive = false
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self, authorized }
    },
    dispatch
  } = useAppContext();
  const [phoneDetail, setPhoneDetail] = useState('');
  const [showTooltipCopy, setShowTooltipCopy] = useState(false);

  const serviceDisplay = getServiceCardDisplay(item.service_ids);
  const serviceAddon = getServiceCardAddon(item.service_ids);

  const isPinCard = serviceDisplay?.isPin || serviceAddon?.isPin || false;
  const getJobsName = getJobTypes(jobConfig?.job_types, item.job_types);

  const orgType = item?.is_partner
    ? 'partner'
    : item?.org_level == 3
    ? 'level3'
    : '';
  const showTreat = item?.benefits?.length > 0 && serviceAddon.hasTreat;
  const borderColor = showTreat ? serviceDisplay.borderColor : '#E3E3E5';
  const hasBadgesService = serviceAddon.badges?.length > 0;
  const isJobDelete = item?.is_job_delete || false;

  const handleWithServiceEnd = (nextFunction: () => void) => {
    if (!item.allow_apply) {
      toast.warning(Constant.post_detail.service_end);
    } else {
      nextFunction();
    }
  };

  const getPhoneDetail = async () => {
    const phone =
      item.phone ||
      (await getEncryptedPhone(item.id, item.phone_enc, self?.id));
    setPhoneDetail(phone);
    return phone;
  };

  const onClickPhone = async () => {
    const { success, data } = await getDetail(item.id, true);
    if (success) {
      gaContactCall(false, data);
      if (!authorized) {
        setShowLogin(true);
        return;
      }

      if (!phoneDetail) {
        trackingContact(
          item.id,
          item.user_id,
          Constant.tracking_contact_type.call
        );
      }

      let phone = phoneDetail;
      if (!phone) {
        phone = await getPhoneDetail();
      }
      gaContactCall(true, data);
      copyToClipboard(phone);
      setShowTooltipCopy(true);
      if (isMobile) {
        window.location.href = `tel:${phone}`;
      }
    }
  };

  useEffect(() => {
    let timer = null;
    if (showTooltipCopy) {
      timer = setTimeout(() => {
        setShowTooltipCopy(false);
      }, 4000);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [showTooltipCopy]);

  const handleApply = async () => {
    const { success } = await getDetail(item.id, true);
    if (success) {
      pushApplyGA(item);
      handleWithServiceEnd(() => onApply(item));
    }
  };

  return (
    <div className="relative w-full mx-auto overflow-visible">
      <div
        style={{
          borderColor: isActive ? '#084AB9' : `${borderColor}`,
          backgroundColor: `${serviceDisplay.background}`
        }}
        className={`relative  overflow-visible  cursor-pointer rounded-lg  border-solid p-4 hover:shadow-md transition-shadow  group/card 
          ${isActive ? 'border-2 ' : 'border-[1px]'}
          `}
        onClick={() => {
          if (!showDetail && !isMobile) {
            return;
          }
          onClick(item, post_listing);
        }}
      >
        {isActive && (
          <div
            className="absolute right-[-16px] top-1/2 -translate-y-1/2 bg-[#084AB9] w-4 h-6"
            style={{
              clipPath:
                'polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)'
            }}
          />
        )}
        {!showDetail && !isMobile && (
          <Link
            href={item.url}
            aria-label="link detail"
            className="absolute inset-0 z-[1]"
            onClick={e => {
              if (isMobile) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
          />
        )}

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

                {item.is_expired && <BluerServiceIsExpired />}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 flex-1 min-w-0 w-full">
            <div
              className={`flex items-center gap-2 flex-wrap flex-row max-lg:flex-col max-lg:items-start
               ${showDetail ? 'lg:flex-col lg:items-start' : ''}
             
              `}
            >
              <BadgeService badges={serviceAddon.badges} />

              <h3
                className={`flex-1 text-[#000] font-bold text-base line-clamp-1 max-lg:line-clamp-2 ${
                  isPinCard ? 'pr-6' : ''
                } 
                ${serviceAddon.isOutstanding ? 'text-[#BF1D28]' : ''}
                ${!hasBadgesService && isPinCard ? 'max-lg:pr-4' : ''}
                ${
                  showDetail &&
                  (!hasBadgesService ||
                    (hasBadgesService && !item?.company_name))
                    ? 'line-clamp-2'
                    : ''
                }
                `}
              >
                {item.title}
              </h3>
            </div>
            <OrganizationBlock
              orgType={orgType}
              companyName={item.company_name}
              className="max-lg:hidden"
            />

            <PriceDisplay
              className={`max-lg:hidden 
                ${showDetail ? 'lg:hidden' : ''}
                `}
              price={item.price_display}
            />
          </div>
          {!showDetail && !isHiddenQuickView && (
            <div
              onClick={() => onClick(item, post_listing)}
              className="hidden absolute right-0 bottom-0 mb-1 h-10 w-[89px] z-[2] cursor-pointer gap-1  lg:group-hover/card:flex items-center "
            >
              <span className="text-[--default] text-xs font-bold">
                Xem nhanh
              </span>
              <IconContent icon="/icons/quick-view.svg" size={20} />
            </div>
          )}
        </div>

        <OrganizationBlock
          orgType={orgType}
          companyName={item.company_name}
          className="lg:hidden max-lg:pb-2"
        />

        <PriceDisplay
          className={`block ${showDetail ? 'lg:block lg:pt-2' : 'lg:hidden'}`}
          price={item.price_display}
        />
        <div
          className={`w-full relative flex gap-4 flex-col items-start pt-[10px] max-lg:gap-2 max-lg:pt-2
          ${showDetail ? 'lg:pt-2 lg:gap-2' : ''}
          ${!showDetail && !showTreat ? 'lg:mb-4' : ''}
            `}
        >
          <div
            className={`flex w-full items-start gap-4 max-lg:flex-col max-lg:gap-2 
              ${showDetail ? 'flex-col lg:gap-2' : ''}
               ${!showTreat ? 'max-lg:pb-2' : ''}
              `}
          >
            {getJobsName && (
              <div
                className={`flex items-center gap-1 min-w-0 max-w-[30%] max-lg:max-w-full
              ${showDetail ? 'lg:max-w-full' : ''}
              `}
              >
                <IconContent icon="/icons/16/job-types.svg" size={16} />
                <span className="truncate text-xs font-normal text-[--gray70]">
                  {getJobsName}
                </span>
              </div>
            )}

            <div
              className={`flex items-center gap-1 min-w-0 max-w-[30%] max-lg:max-w-full 
             ${showDetail ? 'lg:max-w-full' : ''}
              `}
            >
              <IconContent icon="/icons/16/location-gray.svg" size={16} />
              <span className="truncate text-xs font-normal text-[--gray70]">
                {item.location}
              </span>
            </div>
          </div>

          {showTreat && (
            <div
              className={`w-full border-solid border-t-[1px] border-[#DEDEDE] max-lg:pb-[12px] 
             ${showTreat && showDetail ? 'lg:pb-2' : ''}
            `}
            >
              <ul className="w-full mt-2  text-[--gray70] text-xs flex flex-col gap-1">
                {item.benefits.map((treat: string, index: number) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="w-[6px] h-[6px] rounded-full bg-[#BF1D28]" />
                    <span className="text-[--gray70] line-clamp-1 flex-1">
                      {treat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {serviceDisplay?.showContact && !showDetail && (
            <div className="flex items-center gap-2 w-full justify-end absolute right-0 top-0 z-[2] max-lg:relative max-lg:mb-4">
              {!isJobDelete && (
                <button
                  className="bg-[#084AB9] 
            rounded-lg border-[1px] border-solid  border-[rgba(255, 255, 255, 0.00)] text-[#FFF] text-sm font-bold h-7 w-[100px] max-lg:w-[50%] hover:bg-[#043c9a]"
                  onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleApply();
                  }}
                >
                  Ứng tuyển
                </button>
              )}
              <button
                onClick={e => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleWithServiceEnd(() => onClickPhone());
                }}
                className="relative bg-[--state-white] flex items-center justify-center hover:bg-[--cement-lightest]
            rounded-lg border-[1px] border-solid  border-[--default] text-[--default] text-sm font-bold h-7 w-[145px] max-lg:w-[50%]"
              >
                <IconContent
                  icon="/icons/phone.svg"
                  size={20}
                  className="mr-2"
                />
                {!phoneDetail ? item.phone_display : phoneDetail}
                {showTooltipCopy && <TooltipCopy />}
              </button>
            </div>
          )}
        </div>
        <div className="w-full flex justify-end text-xs text-[--gray70]">
          <IconContent
            icon="/icons/16/lock-gray.svg"
            size={16}
            className="mr-1"
          />
          {item.publish_display}
        </div>
      </div>
    </div>
  );
};

export default CardItemListing;
