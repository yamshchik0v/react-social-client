import { useSelector } from 'react-redux'
import { selectCurrent } from '../../features/user/userSlice'
import { Card, CardBody, CardHeader, Image } from '@heroui/react'
import { BASE_URL } from '../../constants'
import { Link } from 'react-router'
import { MdAlternateEmail } from 'react-icons/md'

export const Profile = () => {
  const current = useSelector(selectCurrent)
  if (!current) return null
  const { name, email, avatarUrl, id } = current
  return (
    <Card className='py-4 px-2 max-w-fit'>
      <section className='flex flex-row md:flex-col flex-nowrap items-center gap-4'>
        <CardHeader className='pb-0 pt-2 px-4 max-md:py-0 max-w-fit shrink-0'>
          <Image
            alt='Card profile'
            className='object-cover rounded-xl max-md:w-[80px]'
            src={BASE_URL + avatarUrl}
            width={150}
          />
        </CardHeader>
        <CardBody className='max-w-fit flex-1'>
          <Link to={`/users/${id}`}>
            <h4 className='font-bold text-large mb-2 max-md:m-0'>{name}</h4>
          </Link>
          <p className='text-default-500 flex items-center gap-2 max-md:gap-0.5'>
            <MdAlternateEmail />
            {email}
          </p>
        </CardBody>
      </section>
    </Card>
  )
}
