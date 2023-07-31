import { Container } from "@/components/common";
import {
  UrgentJobListWrapper,
  UrgentJobItem,
  UrgentJobList,
  UrgentJobTitleWrapper,
  UrgentJobViewMore,
  UrgentJobWrapper
} from "./style";
import BackgroundImageStatic from "@/components/common/background-image";
import { numberWithDots } from "@/utils/common";

const UrgentJob = ({ title, items, next_total }) => {
  return (
    <Container>
      <UrgentJobWrapper>
        <UrgentJobListWrapper>
          <UrgentJobTitleWrapper>
            <h2>{title}</h2>
            <BackgroundImageStatic
              widthSize="24px"
              heightSize="24px"
              position="-1113px -21px"
            />
          </UrgentJobTitleWrapper>

          <UrgentJobList>
            {items.map(item => (
              <UrgentJobItem key={item.id} {...item} />
            ))}
          </UrgentJobList>
        </UrgentJobListWrapper>

        {next_total > 0 && (
          <UrgentJobViewMore>
            {`Xem thêm ${numberWithDots(next_total)} tin`}
            <BackgroundImageStatic
              widthSize="24px"
              heightSize="24px"
              position="-41px -16px"
            />
          </UrgentJobViewMore>
        )}
      </UrgentJobWrapper>
    </Container>
  );
};

export default UrgentJob;
