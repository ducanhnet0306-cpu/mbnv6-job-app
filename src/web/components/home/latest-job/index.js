import { Container } from "@/components/common";
import {
  LatestJobListWrapper,
  UrgentJobItem,
  LatestJobList,
  LatestJobTitle,
  LatestJobViewMore,
  LatestJobWrapper
} from "./style";
import BackgroundImageStatic from "@/components/common/background-image";
import { numberWithDots } from "@/utils/common";

const LatestJob = ({ title, items, next_total }) => {
  return (
    <Container>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitle>{title}</LatestJobTitle>

          <LatestJobList>
            {items.map(item => (
              <UrgentJobItem key={item.id} {...item} />
            ))}
          </LatestJobList>
        </LatestJobListWrapper>

        {next_total > 0 && (
          <LatestJobViewMore>
            {`Xem thêm ${numberWithDots(next_total)} tin`}
            <BackgroundImageStatic
              widthSize="24px"
              heightSize="24px"
              position="-41px -16px"
            />
          </LatestJobViewMore>
        )}
      </LatestJobWrapper>
    </Container>
  );
};

export default LatestJob;
