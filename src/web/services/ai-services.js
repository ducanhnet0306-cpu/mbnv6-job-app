import { method, privateApi } from './api';

export const aIServices = {
  getProfileSuggestions: p =>
    privateApi(`/tracking/v1/chat-gpt`, method.post, p)
};
