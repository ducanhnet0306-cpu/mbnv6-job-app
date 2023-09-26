import CreateJobseekerStep from '@/components/create-jobseeker';
import { Constant } from '@/resources';
import { commonServices } from '@/services';
import { useEffect, useState } from 'react';

const CreateJobseeker = () => {
  const [jobConfig, setJobConfig] = useState({});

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
      <CreateJobseekerStep jobConfig={jobConfig} />
    </>
  );
};

CreateJobseeker.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true,
  test: true
};

export default CreateJobseeker;
