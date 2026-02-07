import { Button, Card } from '@heroui/react'
import { useState, type FC } from 'react'
import type { User } from '../../app/types'
import { Image } from '@heroui/react'
import { BASE_URL } from '../../constants'
import { useSelector } from 'react-redux'
import { selectCurrent } from '../../features/user/userSlice'
import { Link } from '@heroui/react'
import { MdAlternateEmail } from 'react-icons/md'
import useHandleFollow from '../../hooks/useHandleFollow'
import { useLazyCurrentQuery } from '../../app/services/userApi'
import { FiUserPlus } from 'react-icons/fi'

interface UserCardProps {
  className?: string
  user: User
}

export const UserCard: FC<UserCardProps> = ({ user }) => {
  const current = useSelector(selectCurrent)
  const [triggerCurrent] = useLazyCurrentQuery()
  const [error, setError] = useState('')
  const { handleFollow } = useHandleFollow({
    onSuccess: async () => {
      await triggerCurrent().unwrap()
    },
    onError: setError,
  })
  const isCurrentFollowing = current
    ? current?.following.find(follow => follow.followingId === user.id) !==
      undefined
    : false
  return (
    <Card className='flex flex-row justify-between items-center p-3'>
      <div className='flex gap-5'>
        <Link href={`/users/${user.id}`}>
          <Image
            alt='User profile'
            className='object-cover max-md:w-[80px] rounded-full ring-1'
            src={BASE_URL + user.avatarUrl}
            width={40}
          />
        </Link>
        <section>
          <Link
            href={`/users/${user.id}`}
            className='text-default-0 hover:underline'
          >
            <h4 className='font-bold'>{user.name}</h4>
          </Link>

          <p className='text-default-500 flex items-center text-sm'>
            <MdAlternateEmail className='text-default-600' />
            {user.email}
          </p>
        </section>
      </div>
      <section className='flex justify-between gap-4'>
        <div>
          <Button
            endContent={isCurrentFollowing ? null : <FiUserPlus />}
            onPress={() => handleFollow(user.id, isCurrentFollowing)}
            variant={isCurrentFollowing ? 'bordered' : 'solid'}
            color={isCurrentFollowing ? 'default' : 'primary'}
            size='sm'
            className='w'
          >
            {!error && isCurrentFollowing ? 'Following' : 'Follow'}
          </Button>
        </div>
      </section>
    </Card>
  )
}
