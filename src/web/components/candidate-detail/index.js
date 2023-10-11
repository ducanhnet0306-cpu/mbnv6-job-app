import { Container, MobileHeader } from '../common';
import {
  CandidateContent,
  CandidateDetailWrapper,
  LeftColumn,
  RightColumn
} from './style';

const CandidateDetail = ({ citiesConfig, detail, jobConfig }) => {
  return (
    <Container>
      <CandidateDetailWrapper>
        <MobileHeader title="Hồ sơ ứng viên" />

        <CandidateContent>
          <LeftColumn detail={detail} citiesConfig={citiesConfig} />

          <RightColumn
            detail={detail}
            citiesConfig={citiesConfig}
            jobConfig={jobConfig}
          />
        </CandidateContent>
      </CandidateDetailWrapper>
    </Container>
  );
};

export default CandidateDetail;
