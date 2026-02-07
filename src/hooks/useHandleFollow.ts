import {
  useFollowUserMutation,
  useUnfollowUserMutation,
} from '../app/services/followsApi'
import { hasErrorField } from '../app/utils/has-error-field'

const useHandleFollow = (options?: {
  onSuccess?: () => void | Promise<void>
  onError?: (message: string) => void
}) => {
  const [followUser] = useFollowUserMutation()
  const [unfollowUser] = useUnfollowUserMutation()

  const handleFollow = async (userId: string, isFollowing: boolean) => {
    try {
      if (isFollowing) await unfollowUser(userId).unwrap()
      else await followUser({ followingId: userId }).unwrap()
      await options?.onSuccess?.()
    } catch (err) {
      const message = hasErrorField(err)
        ? (err as { data: { error: string } }).data.error
        : String(err)
      options?.onError?.(message)
    }
  }
  return { handleFollow }
}

export default useHandleFollow
