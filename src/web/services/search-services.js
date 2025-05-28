import { publicApi } from './api';

export const searchServices = {
  getSuggests: p => publicApi(`/job/v1/suggests?q=${p.q}&limit=${p.limit}`)
};
