import { type FC, type JSX } from 'react'
import { useCurrentQuery } from '../../app/services/userApi'
import { Spinner } from '@heroui/react'

interface AuthGuardProps {
  children: JSX.Element
}

export const AuthGuard: FC<AuthGuardProps> = ({ children }) => {
  const { isLoading } = useCurrentQuery()
  if (isLoading) {
    return (
      <section className='w-screen h-screen flex items-center justify-center'>
        <Spinner size="lg" />
      </section>
    )
  }
  return children
}
