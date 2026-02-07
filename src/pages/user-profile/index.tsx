import { Button, Card, Image, useDisclosure } from '@heroui/react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router'
import { resetUser, selectCurrent } from '../../features/user/userSlice'
import {
  useGetUserByIdQuery,
  useLazyCurrentQuery,
  useLazyGetUserByIdQuery,
} from '../../app/services/userApi'
import { useEffect, useState } from 'react'
import { GoBack } from '../../components/go-back'
import { BASE_URL } from '../../constants'
import {
  MdOutlinePersonAddAlt1,
  MdOutlinePersonAddDisabled,
} from 'react-icons/md'
import { CiEdit } from 'react-icons/ci'
import { ProfileInfo } from '../../components/profile-info'
import { formatToClientDate } from '../../app/utils/format-to-client-date'
import { CountInfo } from '../../components/count-info'
import { hasErrorField } from '../../app/utils/has-error-field'
import { ErrorMessage } from '../../components/error-message'
import { EditProfile } from '../../components/edit-profile'
import useHandleFollow from '../../hooks/useHandleFollow'

export const UserProfile = () => {
  const { id } = useParams<{ id: string }>()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { data } = useGetUserByIdQuery(id ?? '')
  const [triggerGetUserById] = useLazyGetUserByIdQuery()
  const [error, setError] = useState('')
  const currentUser = useSelector(selectCurrent)
  const [triggerCurrent] = useLazyCurrentQuery()
  const dispatch = useDispatch()

  useEffect(() => () => {
    dispatch(resetUser())
  })

  const { handleFollow } = useHandleFollow({
    onSuccess: async () => {
      if (id) {
        await triggerGetUserById(id).unwrap()
        await triggerCurrent().unwrap()
        onClose()
      }
    },
    onError: setError,
  })

  const handleClose = async () => {
    try {
      if (id) {
        await triggerGetUserById(id).unwrap()
        await triggerCurrent().unwrap()
        onClose()
      }
    } catch (error) {
      if (hasErrorField(error)) setError(error.data.error)
      else setError(error as string)
    }
  }

  if (!data) {
    return null
  }

  return (
    <>
      <GoBack />
      <ErrorMessage error={error} />
      <section className='flex items-stretch gap-4'>
        <Card className='flex flex-col items-center text-center space-y-4 p-5 flex-1 grow'>
          <Image
            className='object-cover rounded-xl'
            src={`${BASE_URL}${data?.avatarUrl}`}
            alt={data.name}
            width={200}
            height={200}
          />
          <section className='flex flex-col text-2xl font-bold gap-4 items-center'>
            {data.name}
            {currentUser?.id !== data.id ? (
              <Button
                onPress={() =>
                  id && data && handleFollow(id, data.isFollowing ?? false)
                }
                color={data.isFollowing ? 'default' : 'primary'}
                variant='flat'
                className='gap-2'
                endContent={
                  data.isFollowing ? (
                    <MdOutlinePersonAddDisabled />
                  ) : (
                    <MdOutlinePersonAddAlt1 />
                  )
                }
              >
                {data.isFollowing ? 'Unfollow' : 'Follow'}
              </Button>
            ) : (
              <Button onPress={() => onOpen()} endContent={<CiEdit />}>
                Edit profile
              </Button>
            )}
          </section>
        </Card>
        <Card className='flex flex-col space-y-4 p-5 flex-2 items-start'>
          <ProfileInfo title='Email' info={data.email} />
          <ProfileInfo title='Location' info={data.location} />
          <ProfileInfo
            title='Date of dirth'
            info={formatToClientDate(data.dateOfBirth).slice(0, -6)}
          />
          <ProfileInfo title='About' info={data.bio} />
          <div className='flex gap-2'>
            <CountInfo title={'Follows'} count={data.following.length} />
            <CountInfo title={'Followers'} count={data.followers.length} />
          </div>
        </Card>
      </section>
      <EditProfile isOpen={isOpen} onClose={handleClose} user={data} />
    </>
  )
}
