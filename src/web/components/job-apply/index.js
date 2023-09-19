import { commonServices } from '@/services';
import Modal from '../common/modal';
import { JobApplyInfo } from './info';
import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';
import { AddPasswordModal } from './sub-modal/add-password';
import { useAppContext } from '@/context';

const JobApply = props => {
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();
  const { isActive, setActive } = props;

  const [jobConfig, setJobConfig] = useState({});
  const [openAddPassword, setOpenAddPassword] = useState(false);
  const [dataPassword, setDataPassword] = useState({});

  console.log('dataPassword :>> ', dataPassword);

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, []);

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
        mobileFull
        cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
        allowCloseWhenClickOutside={false}
        renderContent={() => (
          <JobApplyInfo
            {...props}
            jobConfig={jobConfig}
            setActivePassword={setOpenAddPassword}
            setDataAddPassword={setDataPassword}
            self={self}
            dispatch={dispatch}
          />
        )}
      />

      {openAddPassword && (
        <Modal
          isActive
          setActive={setOpenAddPassword}
          mobileFull
          cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
          renderContent={() => (
            <AddPasswordModal
              setActive={setOpenAddPassword}
              data={dataPassword}
              dispatch={dispatch}
            />
          )}
        />
      )}
    </>
  );
};

export default JobApply;
