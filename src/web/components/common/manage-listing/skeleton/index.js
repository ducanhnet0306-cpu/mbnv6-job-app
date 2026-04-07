import {
  ButtonContainer,
  ButtonSkeleton,
  Card,
  IdSkeleton,
  InfoSkeleton,
  LineVertical,
  LocationSkeleton,
  PositionSkeleton,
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
        <PositionSkeleton />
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
