import { useAppContext } from '@/context';
import { SpecialWrapper } from './style';
import { Fragment } from 'react';
import { ShrinkSpecialJobItem, SpecialJobItemPC } from './pc-item';
import { SpecialJobItemMobile } from './mobile-item';

const SpecialJob = ({
  specials,
  jobConfig,
  onTrackingGA,
  onClick,
  showDetail,
  activeItem,
  categoryConfig,
  isSpecial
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
                <Fragment key={item.id}>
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
                </Fragment>
              ))}
            </>
          </SpecialWrapper>
        </>
      )}
    </>
  );
};

export default SpecialJob;
