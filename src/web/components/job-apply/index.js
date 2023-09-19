import { commonServices } from '@/services';
import Modal from '../common/modal';
import { JobApplyInfo } from './info';
import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';

const JobApply = props => {
  const { isActive, setActive, detail } = props;

  const [jobConfig, setJobConfig] = useState({});

  useEffect(() => {
    if (isActive && Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, [isActive, jobConfig]);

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
        isRecruit={true}
        renderContent={() => {
          return (
            <JobApplyInfo {...props} jobConfig={jobConfig} detail={detail} />
          );
        }}
      />
    </>
  );
};

export default JobApply;
