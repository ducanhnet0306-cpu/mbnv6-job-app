import { IconContent } from '@/components/common/button/icon/icon-content';
import { ServiceBadgeAddon } from '@/utils/service';

type PriceDisplayProps = {
  className?: string;
  price?: string;
};

export const PriceDisplay = ({ className, price }: PriceDisplayProps) => {
  return (
    price && (
      <p className={`text-[#BF1D28] font-bold text-base ${className}`}>
        {price}
      </p>
    )
  );
};

type BadgeServiceProps = {
  badges: ServiceBadgeAddon[];
};
export const BadgeService = ({ badges }: BadgeServiceProps) => {
  if (badges?.length <= 0) return;
  return (
    <div className="relative flex items-start gap-2 flex-wrap max-md:top-[-2px]">
      {badges.map(badge => (
        <div
          key={badge.id}
          className="
            inline-flex items-center gap-[2px]
            h-5
            px-[10px]
            rounded-lg
            text-white text-xs font-bold 
          "
          style={{ backgroundColor: badge.bg }}
        >
          <IconContent icon={badge.icon} size={12} />
          <span className="leading-none">{badge.name}</span>
        </div>
      ))}
    </div>
  );
};

type OrgProps = {
  orgType: string;
  companyName: string;
  className?: string;
};

export const OrganizationBlock = ({
  orgType,
  companyName = '',
  className
}: OrgProps) => {
  if (!companyName) {
    return null;
  }
  return (
    <div className={`flex items-center min-w-0 ${className}`}>
      {orgType === 'partner' && (
        <>
          <span className="text-[#FF641E] font-bold text-[13px]">Đối tác</span>
          <span className="inline-block w-[0.5px] h-4 bg-[--cement-darkest] mx-1" />
        </>
      )}
      <div className="flex items-center min-w-0 flex-1">
        <span className="truncate text-[--cement-darkest] font-normal text-[13px]">
          {companyName}
        </span>

        {orgType === 'level3' && (
          <IconContent
            icon="/icons/16/verify-green.svg"
            size={16}
            className="ml-[2px] flex-shrink-0"
          />
        )}
      </div>
    </div>
  );
};

export const TooltipCopy = () => {
  return (
    <div className="absolute left-1/2  z-[1] w-fit -translate-x-1/2 rounded-lg bg-[#ECF6FE] px-[5px] py-[3px] top-[-37px]">
      <span className="whitespace-nowrap text-center font-[Arial] text-[13px] font-normal leading-[150%] text-black">
        Đã sao chép
      </span>
      <span
        className="absolute left-1/2 bottom-[-9px] h-[9px] w-[9px] -translate-x-1/2 bg-[#ECF6FE] clip-path-tooltip-arrow"
        style={{
          clipPath: 'polygon(50% 85%, 100% 0, 0 0)'
        }}
      />
    </div>
  );
};

export const BluerServiceIsExpired = () => {
  return (
    <div className="w-[70px] h-[70px] absolute inset-0 bg-black/50 rounded flex flex-col items-center justify-center left-1 top-1">
      <IconContent
        icon="/icons/32/clock.svg"
        size={16}
        className="ml-[2px] flex-shrink-0"
      />
      <span className="text-xs leading-[150%] text-white">
        <span>Tin hết hạn</span>
      </span>
    </div>
  );
};

export const BlockJobBenefit = ({
  list = [],
  hasTreat
}: {
  list: Array<string>;
  hasTreat: boolean;
}) => {
  if (list?.length <= 0) return null;
  return (
    <div
      className={`flex flex-col    
        ${
          hasTreat
            ? 'rounded-lg bg-[#F8F4FF] p-4 gap-2 max-lg:relative max-lg:left-[-16px]  max-lg:w-[calc(100%+32px)] max-lg:rounded-none'
            : 'gap-3 '
        }
        
        `}
    >
      <div className="flex items-center">
        {hasTreat && (
          <IconContent
            icon="/images/detail/type/treat.svg"
            size={24}
            className="mr-1"
          />
        )}
        <span className="text-base font-bold text-[#212325]">
          Đãi ngộ hấp dẫn
        </span>
      </div>
      <ul className="w-full list-disc pl-5  text-[--cement-darkest] text-[15px] leading-[23px]">
        {list.map((treat: string, index: number) => (
          <li key={index}>
            <span className="flex-1">{treat}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
