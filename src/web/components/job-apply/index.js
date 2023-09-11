import { commonServices } from '@/services';
import Modal from '../common/modal';
import { JobApplyInfo } from './info';
import { device } from '@/styles/break-points';

const JobApply = props => {
  const { isActive, setActive } = props;

  const getJobConfig = async () => {
    const res = await commonServices.getJobConfig();
    if (res.success) {
    }
  };
  return (
    <>
      <Modal
        isActive={isActive}
        setActive={setActive}
        mobileFull={true}
        cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
        noPadding={true}
        renderContent={() => {
          return <JobApplyInfo {...props} />;
        }}
      />
    </>
  );
};

export default JobApply;
