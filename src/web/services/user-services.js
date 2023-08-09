import { method, privateApi, publicApi } from "./api";

export const userServices = {
  getUserProfile: p => publicApi(`/identity/v1/users/${p.id}/profile`),
  getFavoriteClassifieds: p =>
    privateApi(`/tracking/v1/favorites?offset=${p.offset}`),
  addFavoriteClassified: p =>
    privateApi("/tracking/v1/favorites", method.post, p),
  deleteFavoriteClassified: p =>
    privateApi(`/tracking/v1/favorites/${p.id}`, method.delete),
  getFavoriteCandidates: p => privateApi(""),
  addFavoriteCandidate: p => privateApi(""),
  deleteFavoriteCandidate: p => privateApi("")
};
