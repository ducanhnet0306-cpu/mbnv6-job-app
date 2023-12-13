import { Container } from '@/components/common';
import {
  PotentialCandidateListWrapper,
  PotentialCandidateItem,
  PotentialCandidateList,
  PotentialCandidateTitle,
  PotentialCandidateWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { ViewMoreButton } from '@/components/common/form';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import { useAppContext } from '@/context';

const PotentialCandidate = ({
  title,
  items,
  total,
  citiesConfig,
  jobConfig
}) => {
  const router = useRouter();
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const nextTotal = total - items.length;

  const onViewMore = () => {
    router.push(Resources.pages.candidates);
  };

  return (
    <Container>
      <PotentialCandidateWrapper>
        <PotentialCandidateListWrapper>
          <PotentialCandidateTitle>{title}</PotentialCandidateTitle>

          {!isMobile && <LineHR />}

          <PotentialCandidateList>
            {items?.map(item => (
              <PotentialCandidateItem
                key={item.user_id}
                item={{ ...item }}
                citiesConfig={citiesConfig}
                jobTypes={jobConfig?.job_types}
              />
            ))}
          </PotentialCandidateList>
        </PotentialCandidateListWrapper>

        {nextTotal > 0 && (
          <ViewMoreButton onClick={onViewMore}>
            {`Xem thêm ${numberWithDots(nextTotal)} hồ sơ`}
            <img src="/icons/arrow-right-green.svg" />
          </ViewMoreButton>
        )}
      </PotentialCandidateWrapper>
    </Container>
  );
};

export default PotentialCandidate;
