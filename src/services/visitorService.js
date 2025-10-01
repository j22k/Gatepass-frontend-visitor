import { publicApi } from './api'

export const visitorService = {
  // Get visitor request by tracking code (public)
  getVisitorRequestByTrackingCode: async (trackingCode) => {
    const response = await publicApi.get(`/api/visitors/track/${trackingCode}`)
    return response.data.data
  },
}
