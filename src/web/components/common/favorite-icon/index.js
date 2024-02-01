import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import { FavoriteWrapper } from './style';
import {
  addFavoriteCandidate,
  addFavoriteClassified,
  deleteFavoriteCandidate,
  deleteFavoriteClassified
} from '@/utils/favorites';

const FavoriteClassifiedIcon = ({ id, width, height }) => {
  const {
    state: {
      user: { authorized, favoriteClassifieds }
    },
    dispatch
  } = useAppContext();

  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(favoriteClassifieds?.includes(id));
  }, [favoriteClassifieds, id]);

  const onLike = () => {
    liked
      ? deleteFavoriteClassified(id, authorized, dispatch)
      : addFavoriteClassified(id, authorized, dispatch);
  };

  return null;

  // Tạm thời đóng chức năng 'Thích tin'
  // return (
  //   <FavoriteWrapper
  //     liked={liked}
  //     onClick={onLike}
  //     width={width}
  //     height={height}
  //   >
  //     <img
  //       src={liked ? '/icons/heart-white.svg' : '/icons/heart-outline.svg'}
  //       alt="favorite"
  //     />
  //   </FavoriteWrapper>
  // );
};

const FavoriteCandidateIcon = ({
  id,
  width,
  height,
  likedIcon,
  notLikeIcon
}) => {
  const {
    state: {
      user: { authorized, favoriteCandidates }
    },
    dispatch
  } = useAppContext();

  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(favoriteCandidates?.includes(id));
  }, [favoriteCandidates, id]);

  const onLike = () => {
    liked
      ? deleteFavoriteCandidate(id, authorized, dispatch)
      : addFavoriteCandidate(id, authorized, dispatch);
  };

  return null;

  // Tạm thời đóng chức năng 'Thích tin'
  // return (
  //   <FavoriteWrapper
  //     liked={liked}
  //     onClick={onLike}
  //     width={width}
  //     height={height}
  //   >
  //     <img
  //       src={
  //         liked
  //           ? likedIcon || '/icons/heart-white.svg'
  //           : notLikeIcon || '/icons/heart-outline.svg'
  //       }
  //       alt="favorite"
  //     />
  //   </FavoriteWrapper>
  // );
};

FavoriteClassifiedIcon.defaultProps = {
  width: 24,
  height: 24
};

FavoriteCandidateIcon.defaultProps = {
  width: 24,
  height: 24
};

export { FavoriteClassifiedIcon, FavoriteCandidateIcon };
