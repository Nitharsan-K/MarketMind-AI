
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/v1',
  timeout: 240000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const analyzeWebsite = async (url) => {
  const response = await api.post('/website/analyze', { url })
  return response.data
}
export const analyzeStrategy = async (url) => {
  const response = await api.post('/website/analyze-strategy', { url })
  return response.data
}

export default api
