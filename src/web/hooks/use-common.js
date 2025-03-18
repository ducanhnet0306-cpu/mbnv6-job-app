import { useAppContext } from '@/context';
import { commonAction } from '@/context/actions/common-action';
import { categoryServices, locationServices } from '@/services';
import { useEffect } from 'react';

export const UseCommonType = {
  Cities: 'citys',
  Categories: 'categories',
  All: 'all'
};

export const useCommon = async (type = UseCommonType.All) => {
  const {
    state: {
      common: {
        commonData: { categories, cities }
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
};
