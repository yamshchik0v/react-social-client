import { type FC } from 'react'
import { User as HeroUIUser } from '@heroui/react'
import { BASE_URL } from '../../constants'

interface UserProps {
  name: string
  avatarUrl: string
  description?: string
  className?: string
}

export const User: FC<UserProps> = ({
  name = '',
  avatarUrl = '',
  description = '',
  className = '',
}) => {
  return (
    <HeroUIUser
      name={name}
      className={className}
      description={description}
      avatarProps={{
        src: `${BASE_URL}${avatarUrl}`,
      }}
    />
  )
}
