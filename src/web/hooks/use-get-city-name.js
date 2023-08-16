import { useAppContext } from "@/context";
import { commonAction } from "@/context/actions/common-action";
import { locationServices } from "@/services";
import { useCallback, useEffect } from "react";

export const useGetCityName = () => {
  const {
    state: {
      common: { citiesConfig }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    if (Object.keys(citiesConfig).length === 0) {
      getCitiesConfig();
    }
  }, []);

  const getCitiesConfig = async () => {
    const resp = await locationServices.getCities();
    if (resp.success) {
      dispatch({
        type: commonAction.CITIES_CONFIG,
        payload: { citiesConfig: resp.data }
      });
    }
  };

  return useCallback(
    id => {
      if (citiesConfig) {
        return citiesConfig[id]?.name || id;
      }
      return id;
    },
    [citiesConfig]
  );
};
