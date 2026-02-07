import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../store'
import { BASE_URL } from '../../constants'

interface AuthState {
  auth?: {
    token?: string | null
  }
}

export const baseQuery = fetchBaseQuery({
  baseUrl: `${BASE_URL}/api`,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState & AuthState
    const token = state.user?.token || localStorage.getItem('token')
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }
    return headers
  },
})
const baseQueryWithRetry = retry(baseQuery, { maxRetries: 1 })
export const api = createApi({
  reducerPath: 'splitApi',
  baseQuery: baseQueryWithRetry,
  refetchOnMountOrArgChange: true,
  endpoints: () => ({}),
})
