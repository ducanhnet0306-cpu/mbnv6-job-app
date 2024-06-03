import { method, publicApi } from './api';

export const aIServices = {
  getProfileSuggestions: p => publicApi(`/tracking/v1/chat-gpt`, method.post, p)
};
