import { Container } from "@/components/common";
import {
  PotentialCandidateListWrapper,
  UrgentJobItem,
  PotentialCandidateList,
  PotentialCandidateTitle,
  PotentialCandidateViewMore,
  PotentialCandidateWrapper
} from "./style";
import { numberWithDots } from "@/utils/common";

const PotentialCandidate = ({ title, items, next_total }) => {
  return (
    <Container>
      <PotentialCandidateWrapper>
        <PotentialCandidateListWrapper>
          <PotentialCandidateTitle>{title}</PotentialCandidateTitle>

          <PotentialCandidateList>
            {items.map(item => (
              <UrgentJobItem key={item.id} {...item} />
            ))}
          </PotentialCandidateList>
        </PotentialCandidateListWrapper>

        {next_total > 0 && (
          <PotentialCandidateViewMore>
            {`Xem thêm ${numberWithDots(next_total)} hồ sơ`}
            <img src="/icons/arrow-right-green.svg" />
          </PotentialCandidateViewMore>
        )}
      </PotentialCandidateWrapper>
    </Container>
  );
};

export default PotentialCandidate;
