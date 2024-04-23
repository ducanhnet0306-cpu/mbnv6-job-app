import { privateApi } from './api';

export const walletServices = {
  getLoyalty: () => privateApi(`/wallet/v1/accounts/loyalty`)
};
