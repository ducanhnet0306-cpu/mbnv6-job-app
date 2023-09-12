import { commonServices } from '@/services';
import Modal from '../common/modal';
import { JobApplyInfo } from './info';
import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';
import AddPhone from './add-phone';

const JobApply = props => {
  const { isActive, setActive, detail } = props;

  const [jobConfig, setJobConfig] = useState({});
  const [openAddPhone, setOpenAddPhone] = useState(false);

  useEffect(() => {
    if (isActive && Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, [jobConfig]);

  const getJobConfig = async () => {
    const res = await commonServices.getJobConfig();
    if (res.success) {
      setJobConfig(res.data);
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
          return (
            <JobApplyInfo {...props} jobConfig={jobConfig} detail={detail} />
          );
        }}
      />

      <AddPhone open={openAddPhone} onClose={() => void 0} />
    </>
  );
};

export default JobApply;
