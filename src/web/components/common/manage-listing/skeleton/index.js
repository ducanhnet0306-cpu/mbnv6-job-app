import React from 'react';
import {
  ButtonContainer,
  ButtonSkeleton,
  Card,
  IdSkeleton,
  InfoSkeleton,
  LineVertical,
  LocationSkeleton,
  StatItem,
  StatsSkeleton,
  TitleSkeleton
} from './style';

const ClassifiedCardSkeleton = () => {
  return (
    <Card>
      <InfoSkeleton>
        <TitleSkeleton />
        <LocationSkeleton />
        <IdSkeleton />
        <ButtonContainer>
          <ButtonSkeleton style={{ flex: 0.5 }} />
          <ButtonSkeleton style={{ flex: 0.5 }} />
          <ButtonSkeleton style={{ flex: 0.3 }} />
        </ButtonContainer>
      </InfoSkeleton>

      <LineVertical />

      <StatsSkeleton>
        <TitleSkeleton />
        <div className="item">
          <StatItem />
          <StatItem />
          <StatItem />
        </div>
      </StatsSkeleton>
    </Card>
  );
};

export default ClassifiedCardSkeleton;
