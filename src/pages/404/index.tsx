import { Button, Card } from '@heroui/react'
import { Link } from 'react-router'
import { GoBack } from '../../components/go-back'
import { Header } from '../../components/header'
import { selectIsAuthenticated } from '../../features/user/userSlice'
import { useSelector } from 'react-redux'

export const NotFound = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const route = isAuthenticated ? '-1' : '/auth'
  console.log(isAuthenticated)
  return (
    <div className='relative min-h-screen overflow-hidden'>
      <Header />

      <div className='flex items-center justify-center min-h-full px-4 pb-10 pt-20 '>
        <div className='absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-purple-600/30 blur-[120px]' />
        <div className='absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-cyan-500/30 blur-[120px]' />

        <Card className='relative z-10 w-full max-w-lg border border-default/10 bg-default/5 p-10 text-center'>
          <p className='uppercase tracking-widest text-xl font-extrabold text-default-500'>
            Page not found
          </p>

          <h1 className='mt-4 text-6xl font-black leading-none text-foreground'>
            404
          </h1>

          <p className='mt-6 text-default-600'>
            It looks like you entered the wrong link or the page was deleted.
          </p>

          <div className='mt-8 flex justify-center gap-4 items-center'>
            <GoBack marginBottom={false} />
            {!isAuthenticated && (
              <>
                <div className='text-xs font-bold'>OR</div>
                <Button
                  as={Link}
                  to={route}
                  color='primary'
                  variant='bordered'
                  className='font-semibold'
                >
                  Log in
                </Button>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
