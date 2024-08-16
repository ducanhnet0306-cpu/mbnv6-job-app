import { Constant } from '@/resources';
import { AddonService } from './addon-service';
import { CandidateService } from './candidate-service';

export * from './addon-service';
export * from './candidate-service';

const ServiceDetail = props => {
  const { service } = props;

  if (
    service.service_id === Constant.serviceIds.topads ||
    service.service_id === Constant.serviceIds.urgent
  ) {
    return <AddonService {...props} />;
  }

  if (service.service_id === Constant.serviceIds.buyCandidate) {
    return <CandidateService {...props} />;
  }
};

export default ServiceDetail;
