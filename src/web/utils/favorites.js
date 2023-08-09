import { storage } from "@/browser/storage";
import { useAppContext } from "@/context";
import { userAction } from "@/context/actions/user-action";
import { Constant } from "@/resources";
import { userServices } from "@/services";
import { useEffect } from "react";

export const loadFavoriteClassifieds = () => {
  const {
    state: {
      user: { authorized }
    },
    dispatch
  } = useAppContext();

  const getLocalFavorites = () => {
    const favorites = storage.getCache(
      Constant.storageKey.favorite_classifieds
    );
    if (favorites?.length > 0) {
      dispatchFavorites(favorites);
    }
  };

  const getFavorites = async () => {
    const resp = await userServices.getFavoriteClassifieds({ offset: 0 });
    if (resp.success) {
      dispatchFavorites(resp.data.items);
    }
  };

  const dispatchFavorites = favorites => {
    dispatch({
      type: userAction.ADD_FAVORITE_CLASSIFIEDS,
      payload: { favorites }
    });
  };

  useEffect(() => {
    if (authorized) {
      getFavorites();
    } else {
      getLocalFavorites();
    }
  }, [authorized]);
};

export const loadFavoriteCandidates = () => {
  const {
    state: {
      user: { authorized }
    },
    dispatch
  } = useAppContext();

  const getLocalFavorites = () => {
    const favorites = storage.getCache(Constant.storageKey.favorite_candidates);
    if (favorites?.length > 0) {
      dispatchFavorites(favorites);
    }
  };

  const getFavorites = async () => {
    const resp = await userServices.getFavoriteCandidates({ offset: 0 });
    if (resp.success) {
      dispatchFavorites(resp.data.items);
    }
  };

  const dispatchFavorites = favorites => {
    dispatch({
      type: userAction.ADD_FAVORITE_CANDIDATES,
      payload: { favorites }
    });
  };

  useEffect(() => {
    if (authorized) {
      getFavorites();
    } else {
      getLocalFavorites();
    }
  }, [authorized]);
};
