import { publicApi } from './api'

export const warehouseService = {
  // Public routes (no auth required)
  getPublicWarehouses: async () => {
    const response = await publicApi.get('/api/warehouse/getall')
    return response.data.data
  },
}
