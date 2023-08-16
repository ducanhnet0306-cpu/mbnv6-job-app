import { Container } from "@/components/common";
import {
  PotentialCandidateListWrapper,
  PotentialCandidateItem,
  PotentialCandidateList,
  PotentialCandidateTitle,
  PotentialCandidateViewMore,
  PotentialCandidateWrapper
} from "./style";
import { numberWithDots } from "@/utils/common";

const PotentialCandidate = ({ title, items, total }) => {
  const next_total = total - items.length;

  return (
    <Container>
      <PotentialCandidateWrapper>
        <PotentialCandidateListWrapper>
          <PotentialCandidateTitle>{title}</PotentialCandidateTitle>

          <PotentialCandidateList>
            {items.map(item => (
              <PotentialCandidateItem key={item.user_id} {...item} />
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
