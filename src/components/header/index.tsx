import { Navbar, NavbarBrand, NavbarContent, NavbarItem } from '@heroui/react'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../../features/user/userSlice'
import { HeaderDropdown } from '../header-dropdown'

export const Header = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated)

  return (
    <Navbar>
      <NavbarBrand>
        <p className='font-bold text-inherit'>Social network</p>
      </NavbarBrand>
      <NavbarContent justify='end'>
        <NavbarItem>{isAuthenticated && <HeaderDropdown />}</NavbarItem>
      </NavbarContent>
    </Navbar>
  )
}
