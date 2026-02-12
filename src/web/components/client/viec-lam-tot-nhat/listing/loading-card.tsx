const LoadingCard = ({ length }: { length: number }) => {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length }).map((_, inx) => (
        <ItemLoading key={inx} />
      ))}
    </div>
  );
};

export default LoadingCard;

const ItemLoading = () => (
  <div className="w-full bg-white border border-solid border-[#E3E3E5] rounded-lg px-4 py-4 animate-pulse">
    <div className="flex items-start gap-4">
      <div className="flex items-center justify-center w-[80px] h-[80px] border border-solid border-[#E3E3E5] rounded bg-white">
        <span className="w-[72px] h-[72px] bg-[#EFEFEF] p-1 rounded"></span>
      </div>

      <div className="flex-1 space-y-4 max-lg:space-y-2">
        <div className="h-[18px] bg-[#EFEFEF] rounded-full w-[85%] max-lg:w-full"></div>
        <div className="h-[14px] max-lg:h-[18px] bg-[#EFEFEF] rounded-full w-[50%] max-lg:w-full"></div>
        <div className="h-[14px] bg-[#EFEFEF] rounded-full w-[20%] max-lg:w-[60%]"></div>
      </div>
    </div>

    <div className="flex items-end justify-between pt-2 max-lg:flex-col max-lg:items-start max-lg:pt-4">
      <div className="flex gap-3 w-[55%] max-lg:hidden">
        <div className="h-3 bg-[#EFEFEF] rounded-full w-[35%]"></div>
        <div className="h-3 bg-[#EFEFEF] rounded-full w-[45%]"></div>
      </div>

      <div className="w-full lg:hidden flex flex-col gap-4 pb-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={`w-full h-3 bg-[#EFEFEF] rounded-full ${
              i === 1 ? 'w-[40%]' : ''
            }`}
          />
        ))}
      </div>

      <div className="flex gap-3 max-lg:w-full max-lg:gap-4">
        <div className="h-[22px] max-lg:h-[23px] bg-[#EFEFEF] rounded-md w-[100px] max-lg:w-[50%]"></div>
        <div className="h-[22px] max-lg:h-[23px] bg-[#EFEFEF] rounded-md w-[100px] max-lg:w-[50%]"></div>
      </div>
    </div>
  </div>
);
