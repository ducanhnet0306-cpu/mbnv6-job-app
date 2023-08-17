import { publicApi } from './api'

export const filterServices = {
  getFilterConfig: (p) => publicApi(`/job/v1/filters/config/${p.id}`),
}
