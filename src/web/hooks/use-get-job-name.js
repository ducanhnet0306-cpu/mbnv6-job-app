import { useAppContext } from '@/context';
import { commonAction } from '@/context/actions/common-action';
import { commonServices } from '@/services';
import { useCallback, useEffect } from 'react';

export const useGetJobName = () => {
  const {
    state: {
      common: { jobConfig }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    if (Object.keys(jobConfig).length === 0) {
      getJobConfig();
    }
  }, []);

  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      dispatch({
        type: commonAction.JOB_CONFIG,
        payload: { jobConfig: resp.data }
      });
    }
  };

  return useCallback(
    id => {
      if (jobConfig?.job_types) {
        return jobConfig?.job_types.find(i => i.id === id)?.name || id;
      }
      return id;
    },
    [jobConfig]
  );
};
