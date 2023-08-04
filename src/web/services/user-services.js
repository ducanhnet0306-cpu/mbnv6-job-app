import { publicApi } from "./api";

export const userServices = {
  getUserProfile: p => publicApi(`/identity/v1/users/${p.id}/profile`)
};
