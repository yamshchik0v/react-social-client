import { useGetAllUsersQuery } from '../../app/services/userApi'
import { GoBack } from '../../components/go-back'
import { UserCard } from '../../components/user-card'

export const Users = () => {
  const { data } = useGetAllUsersQuery()
  if (!data) return null
  return (
    <>
      <GoBack />
      <ul className='flex flex-col gap-4'>
        {data?.map(user => (
          <li key={user.id}>
            <UserCard user={user} />
          </li>
        ))}
      </ul>
    </>
  )
}
