import { storage } from "@/browser/storage";
import { useAppContext } from "@/context";
import { userAction } from "@/context/actions/user-action";
import { Constant } from "@/resources";
import { userServices } from "@/services";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import PropTypes from "prop-types";
import { FavoriteWrapper } from "./style";

const favoriteType = { candidate: 1, classified: 2 };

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

const FavoriteClassifiedIcon = ({ id, width, height }) => {
  const {
    state: {
      user: { authorized, favoriteClassifieds }
    },
    dispatch
  } = useAppContext();

  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(favoriteClassifieds.includes(id));
  }, [favoriteClassifieds, id]);

  const addFavoriteClassified = async classified_id => {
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

  const deleteFavoriteClassified = async id => {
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
        payload: { classified_id }
      });
    }
  };

  const onLike = () => {
    liked ? deleteFavoriteClassified(id) : addFavoriteClassified(id);
  };

  return (
    <FavoriteWrapper
      liked={liked}
      onClick={onLike}
      width={width}
      height={height}
    >
      <img
        src={liked ? "/icons/heart-white.svg" : "/icons/heart-outline.svg"}
        alt="favorite"
      />
    </FavoriteWrapper>
  );
};

const FavoriteCandidateIcon = ({ id, width, height }) => {
  const {
    state: {
      user: { authorized, favoriteCandidates }
    },
    dispatch
  } = useAppContext();

  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(favoriteCandidates.includes(id));
  }, [favoriteCandidates, id]);

  const addFavoriteCandidate = async id => {
    let success = false;

    if (authorized) {
      const resp = await userServices.addFavoriteCandidate({ id });
      if (resp.success) {
        success = true;
        toast.success(resp.data.message);
      } else {
        toast.error(resp.error.message);
      }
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

  const deleteFavoriteCandidate = async id => {
    let success = false;

    if (authorized) {
      const resp = await userServices.deleteFavoriteCandidate({ id });
      if (resp.success) {
        success = true;
        toast.success(resp.data.message);
      } else {
        toast.error(resp.error.message);
      }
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

  const onLike = () => {
    liked ? deleteFavoriteCandidate(id) : addFavoriteCandidate(id);
  };

  return (
    <FavoriteWrapper
      liked={liked}
      onClick={onLike}
      width={width}
      height={height}
    >
      <img
        src={liked ? "/icons/heart-white.svg" : "/icons/heart-outline.svg"}
        alt="favorite"
      />
    </FavoriteWrapper>
  );
};

const FavoriteIcon = ({ type, id, width, height }) => {
  if (type === favoriteType.classified) {
    return <FavoriteClassifiedIcon id={id} width={width} height={height} />;
  }

  return <FavoriteCandidateIcon id={id} width={width} height={height} />;
};

FavoriteIcon.propTypes = {
  id: PropTypes.number.isRequired
};

FavoriteIcon.defaultProps = {
  width: 24,
  height: 24,
  type: favoriteType.classified
};

export { FavoriteIcon, favoriteType };
export default FavoriteIcon;
