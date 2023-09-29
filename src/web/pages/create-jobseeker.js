import { Container } from '@/components/common';
import CreateJobseekerStep from '@/components/create-jobseeker';
import { Constant, Resources } from '@/resources';
import { commonServices, jobseekerServices } from '@/services';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

const CreateJobseeker = () => {
  const router = useRouter();

  const [jobConfig, setJobConfig] = useState({});
  const [checkingJobseeker, setCheckingJobseeker] = useState(true);

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
    getJobseeker();
  }, []);

  const getJobConfig = async () => {
    const res = await commonServices.getJobConfig();
    if (res.success) {
      setJobConfig(res.data);
    }
  };

  const getJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      router.replace(Resources.pages.jobseeker);
    } else {
      setCheckingJobseeker(false);
    }
  };

  return (
    <>
      {checkingJobseeker ? (
        <Container>loading...</Container>
      ) : (
        <CreateJobseekerStep jobConfig={jobConfig} />
      )}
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
