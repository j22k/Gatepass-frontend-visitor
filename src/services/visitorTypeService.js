import { publicApi } from './api'

export const visitorTypeService = {
  // Public routes (no auth required)
  getPublicVisitorTypes: async () => {
    const response = await publicApi.get('/api/visitortypes/getall')
    return response.data.data
  },

  createVisitor: async (data) => {
    const response = await publicApi.post('/api/visitors/create', data)
    return response.data.data
  },
}
