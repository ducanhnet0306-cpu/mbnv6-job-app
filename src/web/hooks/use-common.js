import { useAppContext } from '@/context';
import { commonAction } from '@/context/actions/common-action';
import { categoryServices, commonServices, locationServices } from '@/services';
import { useEffect } from 'react';

export const UseCommonType = {
  Cities: 'cities',
  Categories: 'categories',
  /**
   *Type for Cities and  Categories
   */
  All: 'all',
  JobConfig: 'jobConfig'
};

export const useCommon = async (type = UseCommonType.All) => {
  const {
    state: {
      common: {
        commonData: { categories, cities, jobConfig, isLoadingCommon }
      }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    const loadData = async () => {
      if (
        (type === UseCommonType.Cities || type === UseCommonType.All) &&
        Object.keys(cities).length <= 0 &&
        !isLoadingCommon.cities
      ) {
        setLoadingTypeCommon(commonAction.SET_LOADING_CITIES_CONFIG, true);
        await getCities();
        setLoadingTypeCommon(commonAction.SET_LOADING_CITIES_CONFIG, false);
      }

      if (
        (type === UseCommonType.Categories || type === UseCommonType.All) &&
        Object.keys(categories).length <= 0 &&
        !isLoadingCommon.categories
      ) {
        setLoadingTypeCommon(commonAction.SET_lOADING_CATEGORIES_CONFIG, true);
        await getCategories();
        setLoadingTypeCommon(commonAction.SET_lOADING_CATEGORIES_CONFIG, false);
      }

      if (
        type === UseCommonType.JobConfig &&
        Object.keys(jobConfig).length <= 0 &&
        !isLoadingCommon.jobConfig
      ) {
        setLoadingTypeCommon(commonAction.SET_LOADING_JOBS_CONFIG, true);
        await getJobsConfig();
        setLoadingTypeCommon(commonAction.SET_LOADING_JOBS_CONFIG, false);
      }
    };
    loadData();
  }, [type, categories, cities, jobConfig, isLoadingCommon]);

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

  const setLoadingTypeCommon = (type, value) => {
    dispatch({
      type,
      payload: value
    });
  };
};
