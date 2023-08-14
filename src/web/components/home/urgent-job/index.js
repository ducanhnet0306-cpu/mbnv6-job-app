import { Container } from "@/components/common";
import {
  UrgentJobListWrapper,
  UrgentJobItem,
  UrgentJobList,
  UrgentJobTitleWrapper,
  UrgentJobViewMore,
  UrgentJobWrapper
} from "./style";
import { numberWithDots } from "@/utils/common";

const UrgentJob = ({ title, items, next_total }) => {
  return (
    <Container>
      <UrgentJobWrapper>
        <UrgentJobListWrapper>
          <UrgentJobTitleWrapper>
            <h2>{title}</h2>
            <img src="/icons/urgent-job.svg" width="24px" height="24px" />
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
            <img src="/icons/arrow-right-green.svg" />
          </UrgentJobViewMore>
        )}
      </UrgentJobWrapper>
    </Container>
  );
};

export default UrgentJob;
