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
import { useEffect, useState } from 'react';

const limitMobile = 6;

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

  const [potentialCandidateItems, setPotentialCandidateItems] = useState([]);
  const [nextTotal, setNextTotal] = useState();

  useEffect(() => {
    if (isMobile) {
      setPotentialCandidateItems(items.slice(0, limitMobile));
    } else {
      setPotentialCandidateItems(items);
    }
  }, [isMobile]);

  useEffect(() => {
    if (potentialCandidateItems.length > 0) {
      setNextTotal(total - potentialCandidateItems.length);
    }
  }, [potentialCandidateItems]);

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
            {potentialCandidateItems?.map(item => (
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
