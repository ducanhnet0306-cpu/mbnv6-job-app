import { Constant } from '@/resources';
import { AddonService } from './addon-service';
import { CandidateService } from './candidate-service';

export * from './addon-service';
export * from './candidate-service';

const ServiceDetail = props => {
  const { service } = props;

  if (
    service.id === Constant.serviceIds.topads ||
    service.id === Constant.serviceIds.urgent
  ) {
    return <AddonService {...props} />;
  }

  if (service.id === Constant.serviceIds.buyCandidate) {
    return <CandidateService {...props} />;
  }
};

export default ServiceDetail;
