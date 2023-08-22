import { publicApi } from './api'

export const cityServices = {
  getCities: (p) => publicApi(`/job/v1/cities`),
}
