import { Container } from '@/components/common';
import {
  PotentialCandidateListWrapper,
  PotentialCandidateItem,
  PotentialCandidateList,
  PotentialCandidateTitle,
  PotentialCandidateViewMore,
  PotentialCandidateWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';

const PotentialCandidate = ({ title, items, total }) => {
  const router = useRouter();

  const next_total = total - items.length;

  const onViewMore = () => {
    router.push(Resources.pages.candidates);
  };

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
          <PotentialCandidateViewMore onClick={onViewMore}>
            {`Xem thêm ${numberWithDots(next_total)} hồ sơ`}
            <img src="/icons/arrow-right-green.svg" />
          </PotentialCandidateViewMore>
        )}
      </PotentialCandidateWrapper>
    </Container>
  );
};

export default PotentialCandidate;
