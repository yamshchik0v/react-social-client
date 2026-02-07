import { useSelector } from 'react-redux'
import { selectCurrent } from '../../features/user/userSlice'
import { Link } from 'react-router'
import { Card, CardBody } from '@heroui/react'
import { User } from '../../components/user'

export const Following = () => {
  const currentUser = useSelector(selectCurrent)
  if (!currentUser) return null

  return currentUser.following && currentUser.following.length > 0 ? (
    <div className='gap-5 flex flex-col'>
      {currentUser.following.map(user => (
        <Link to={`/users/${user.followingId}`} key={user.following.id}>
          <Card>
            <CardBody className='block'>
              <User
                name={user.following.name ?? ''}
                avatarUrl={user.following.avatarUrl ?? ''}
                description={user.following.email ?? ''}
              />
            </CardBody>
          </Card>
        </Link>
      ))}
    </div>
  ) : (
    <h2>You are not following anybody</h2>
  )
}
