import { method, privateApi } from './api';

export const aIServices = {
  getProfileSuggestions: p =>
    privateApi(`/tracking/v1/open-ai/self-description`, method.post, p)
};
