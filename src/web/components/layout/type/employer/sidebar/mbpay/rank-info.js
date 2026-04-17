import { PayRankMore, SidebarPay, TypeRankInfo } from '../style';
import { Resources } from '@/resources';
import { useAppContext } from '@/context';
import { RankInfo } from '@/utils/common';

const MBPayRankInfo = () => {
  const {
    state: {
      user: { loyalty }
    }
  } = useAppContext();

  const currentRank = RankInfo[loyalty?.loyalty_id];

  return (
    <SidebarPay>
      <PayRankMore>
        <a href={Resources.mbnPages.mbpay} target="_blank">
          Xem chi tiết ví
          <img src={'/icons/quick-view.svg'} alt="" width={14} height={14} />
        </a>
      </PayRankMore>

      <div className="content-rank">
        {currentRank && (
          <TypeRankInfo {...currentRank.style}>
            <div className="line" />
            <div className="logo-container">
              <img src={Resources.images.mbpayLogo} alt="rank-default" />
            </div>
            <div className="text-image">
              <img src={currentRank.imgSrc} alt="rank" />
            </div>
          </TypeRankInfo>
        )}
      </div>
    </SidebarPay>
  );
};

export default MBPayRankInfo;
