'use client';
import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant } from '@/resources';
import { userServices } from '@/services';
import { useEffect, useRef } from 'react';
import { toast } from 'react-toastify';

export const favoriteType = { candidate: 1, classified: 2 };

export const loadFavoriteClassifieds = () => {
  const {
    state: {
      user: { authorized }
    },
    dispatch
  } = useAppContext();
  const hasFetchedRef = useRef(false);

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
    if (hasFetchedRef.current) return;

    if (authorized) {
      hasFetchedRef.current = true;
      getFavorites();
    } else {
      hasFetchedRef.current = true;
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
      // TODO: Xử lí lấy favorite case đăng nhập.
      getLocalFavorites();
      // getFavorites();
    } else {
      getLocalFavorites();
    }
  }, [authorized]);
};

export const addFavoriteClassified = async (
  classified_id,
  authorized,
  dispatch
) => {
  let success = false;

  if (authorized) {
    const resp = await userServices.addFavoriteClassified({ classified_id });
    if (resp.success) {
      success = true;
      toast.success(resp.data.message);
    } else {
      toast.error(resp.error.message);
    }
  } else {
    addLocalFavorite(classified_id, favoriteType.classified);
    success = true;
    toast.success(Constant.favorites.add_classified);
  }

  if (success) {
    dispatch({
      type: userAction.ADD_FAVORITE_CLASSIFIED,
      payload: { classified_id }
    });
  }
};

export const deleteFavoriteClassified = async (id, authorized, dispatch) => {
  let success = false;

  if (authorized) {
    const resp = await userServices.deleteFavoriteClassified({ id });
    if (resp.success) {
      success = true;
      toast.success(resp.data.message);
    } else {
      toast.error(resp.error.message);
    }
  } else {
    deleteLocalFavorite(id, favoriteType.classified);
    success = true;
    toast.success(Constant.favorites.delete_classified);
  }

  if (success) {
    dispatch({
      type: userAction.DELETE_FAVORITE_CLASSIFIED,
      payload: { classified_id: id }
    });
  }
};

export const addFavoriteCandidate = async (id, authorized, dispatch) => {
  let success = false;

  if (authorized) {
    // TODO: Xử lí favorite case đăng nhập.
    addLocalFavorite(id, favoriteType.candidate);
    success = true;
    toast.success(Constant.favorites.add_candidate);
    // const resp = await userServices.addFavoriteCandidate({ id });
    // if (resp.success) {
    //   success = true;
    //   toast.success(resp.data.message);
    // } else {
    //   toast.error(resp.error.message);
    // }
  } else {
    addLocalFavorite(id, favoriteType.candidate);
    success = true;
    toast.success(Constant.favorites.add_candidate);
  }

  if (success) {
    dispatch({
      type: userAction.ADD_FAVORITE_CANDIDATE,
      payload: { id }
    });
  }
};

export const deleteFavoriteCandidate = async (id, authorized, dispatch) => {
  let success = false;

  if (authorized) {
    // TODO: Xử lí case remove favorite case đăng nhập.
    deleteLocalFavorite(id, favoriteType.candidate);
    success = true;
    toast.success(Constant.favorites.delete_candidate);
    // const resp = await userServices.deleteFavoriteCandidate({ id });
    // if (resp.success) {
    //   success = true;
    //   toast.success(resp.data.message);
    // } else {
    //   toast.error(resp.error.message);
    // }
  } else {
    deleteLocalFavorite(id, favoriteType.candidate);
    success = true;
    toast.success(Constant.favorites.delete_candidate);
  }

  if (success) {
    dispatch({
      type: userAction.DELETE_FAVORITE_CANDIDATE,
      payload: { id }
    });
  }
};

const addLocalFavorite = (id, type) => {
  const key =
    type === favoriteType.classified
      ? Constant.storageKey.favorite_classifieds
      : Constant.storageKey.favorite_candidates;
  const favorites = storage.getCache(key);
  let newFavorites = [];
  if (!favorites) {
    newFavorites.push(id);
  } else {
    newFavorites = [...favorites, id];
  }

  storage.setCache(key, newFavorites);
};

const deleteLocalFavorite = (id, type) => {
  const key =
    type === favoriteType.classified
      ? Constant.storageKey.favorite_classifieds
      : Constant.storageKey.favorite_candidates;
  const favorites = storage.getCache(key);
  let newFavorites = [];
  if (favorites?.length > 0) {
    newFavorites = favorites.filter(f => f !== id);
  }

  storage.setCache(key, newFavorites);
};
