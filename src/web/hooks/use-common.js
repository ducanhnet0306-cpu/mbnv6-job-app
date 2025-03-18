import { useAppContext } from '@/context';
import { commonAction } from '@/context/actions/common-action';
import { categoryServices, commonServices, locationServices } from '@/services';
import { useEffect } from 'react';

export const UseCommonType = {
  Cities: 'citys',
  Categories: 'categories',
  All: 'all',
  JobConfig: 'jobConfig'
};

export const useCommon = async (type = UseCommonType.All) => {
  const {
    state: {
      common: {
        commonData: { categories, cities, jobConfig }
      }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    if (
      (type === UseCommonType.Cities || type === UseCommonType.All) &&
      Object.keys(cities).length <= 0
    ) {
      getCities();
    }

    if (
      (type === UseCommonType.Categories || type === UseCommonType.All) &&
      Object.keys(categories).length <= 0
    ) {
      getCategories();
    }

    if (
      type === UseCommonType.JobConfig &&
      Object.keys(jobConfig).length <= 0
    ) {
      getJobsConfig();
    }
  }, [type]);

  const getCategories = async () => {
    const { success, data } = await categoryServices.getConfig();

    if (success) {
      dispatch({
        type: commonAction.SET_CATEGORIES_CONFIG,
        payload: { ...data }
      });
    }
  };

  const getCities = async () => {
    const { success, data } = await locationServices.getCities();
    if (success) {
      dispatch({ type: commonAction.SET_CITIES_CONFIG, payload: { ...data } });
    }
  };

  const getJobsConfig = async () => {
    const { success, data } = await commonServices.getJobConfig();
    if (success) {
      dispatch({ type: commonAction.SET_JOBS_CONFIG, payload: { ...data } });
    }
  };
};
