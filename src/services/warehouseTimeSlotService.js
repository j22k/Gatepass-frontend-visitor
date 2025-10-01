import { publicApi } from './api'

export const warehouseTimeSlotService = {
  // Public endpoint (no auth) - single slot by ID
  getTimeSlotPublicById: async (id) => {
    const response = await publicApi.get(`/api/warehouse-time-slots/${id}`)
    console.log(response.data.data)
    
    return response.data.data
  },
}
