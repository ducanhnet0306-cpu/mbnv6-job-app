import { method, privateApi, publicApi } from './api';

export const searchServices = {
  getSuggests: p => publicApi(`/job/v1/suggests?q=${p.q}&limit=${p.limit}`),
  getSaveSearch: p => publicApi(`/job/v1/saved-searches`),
  saveSearch: p => privateApi(`/job/v1/save-searches`, method.post, p)
};
