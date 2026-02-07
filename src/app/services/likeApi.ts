import type { Like } from '../types'
import { api } from './api'

export const likeApi = api.injectEndpoints({
  endpoints: builder => ({
    likePost: builder.mutation<Like, { postId: string }>({
      query: likeData => ({
        url: '/likes',
        method: 'POST',
        body: likeData,
      }),
    }),
    likeDelete: builder.mutation<Like, string>({
      query: id => ({
        url: `/likes/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
})
export const { useLikePostMutation, useLikeDeleteMutation } = likeApi
export const {
  endpoints: { likePost, likeDelete },
} = likeApi
