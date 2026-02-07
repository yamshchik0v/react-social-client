import React, { useEffect } from 'react'
import { Header } from '../header'
import { Container } from '../container'
import { Navbar } from '../nav-bar'
import { Outlet, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'
import {
  selectIsAuthenticated,
  // selectUser,
} from '../../features/user/userSlice'
// import { Profile } from '../profile'

export const Layout = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  // const user = useSelector(selectUser)
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth')
    }
  }, [isAuthenticated, navigate])
  return (
    <>
      <Header />
      <Container>
        <section className='flex p-4 rounded-2xl overflow-x-scroll no-scrollbar order-first'>
          <Navbar />
        </section>
        <section className='flex-2 p-4'>
          <Outlet />
        </section>
        <section className='flex p-4 max-md:self-end'>
          {/* <div className='flex flex-col gap-5 max-md:w-full'>
            {!user && <Profile />}
          </div> */}
        </section>
      </Container>
    </>
  )
}
