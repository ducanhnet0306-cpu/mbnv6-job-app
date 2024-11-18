import { useAppContext } from '@/context';
import { SpecialWrapper } from './style';
import { ShrinkSpecialJobItem, SpecialJobItemPC } from './pc-item';
import { SpecialJobItemMobile } from './mobile-item';
import { ImpressionTrackingWrapper } from '../post/style';

const SpecialJob = ({
  specials,
  jobConfig,
  onTrackingGA,
  onClick,
  showDetail,
  activeItem,
  categoryConfig,
  isSpecial,
  trackingIds
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <>
      {specials?.length > 0 && (
        <>
          <SpecialWrapper>
            <>
              {specials.map(item => (
                <ImpressionTrackingWrapper
                  key={item.id}
                  item={item}
                  trackingIds={trackingIds}
                >
                  {isMobile ? (
                    <SpecialJobItemMobile
                      item={{ ...item }}
                      jobConfig={jobConfig}
                      onTrackingGA={onTrackingGA}
                      onClick={onClick}
                    />
                  ) : showDetail ? (
                    <ShrinkSpecialJobItem
                      item={{ ...item }}
                      onTrackingGA={onTrackingGA}
                      onClick={onClick}
                      isActive={item.id === activeItem?.id && isSpecial}
                      categoryConfig={categoryConfig}
                    />
                  ) : (
                    <SpecialJobItemPC
                      item={{ ...item }}
                      jobConfig={jobConfig}
                      onTrackingGA={onTrackingGA}
                      onClick={onClick}
                    />
                  )}
                </ImpressionTrackingWrapper>
              ))}
            </>
          </SpecialWrapper>
        </>
      )}
    </>
  );
};

export default SpecialJob;
