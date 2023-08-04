import { Container } from "@/components/common";
import {
  LatestJobListWrapper,
  LatestJobList,
  LatestJobTitle,
  LatestJobViewMore,
  LatestJobWrapper
} from "./style";
import BackgroundImageStatic from "@/components/common/background-image";
import { numberWithDots } from "@/utils/common";
import CommonJobItem from "@/components/common/common-job-item";

const LatestJob = ({ title, items, next_total }) => {
  return (
    <Container>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitle>{title}</LatestJobTitle>

          <LatestJobList>
            {items.map(item => (
              <CommonJobItem key={item.id} {...item} />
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
