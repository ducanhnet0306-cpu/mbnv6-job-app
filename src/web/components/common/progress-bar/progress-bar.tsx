import React from 'react';

interface ProgressBarProps {
  countStep?: number;
  title?: string;
  currentStep: number;
}

const ProgressBar = ({
  countStep = 2,
  title = 'Đăng tin tuyển dụng',
  currentStep
}: ProgressBarProps) => {
  const allStepLabels = ['Nhập nội dung tin đăng', 'Chọn dịch vụ'];
  return (
    <div className="w-full bg-white py-[12px] pb-[13px] lg:py-5 border-b border-[#e5e5e5] mb-0 lg:mb-2">
      <div className="mx-auto px-3 lg:px-5">
        <div className="hidden lg:block text-2xl leading-9 font-semibold text-black mb-[8px] text-left">
          {title}
        </div>

        <div className="w-full flex gap-2 mb-3 h-1 md:h-[6px]">
          {Array.from({ length: countStep }, (_, index) => (
            <div
              key={index}
              className={`
                flex-1 h-full rounded-[2px] transition-colors duration-300
                ${index < currentStep ? 'bg-[#078959]' : 'bg-[#e5e5e5]'}
                `}
            />
          ))}
        </div>

        <div className="flex items-center text-[15px] text-[#000]">
          <div className="flex gap-2 font-semibold">
            Bước {currentStep}:{' '}
            <div className="text-sm font-normal leading-[21px] lg:text-base">
              {allStepLabels[currentStep - 1]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
