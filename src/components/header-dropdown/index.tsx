import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownSection,
  DropdownItem,
  User,
  Avatar,
} from '@heroui/react'
import { useContext } from 'react'
import ThemeContext from '../theme-provider/theme-context'
import { logout, selectCurrent } from '../../features/user/userSlice'
import { useSelector } from 'react-redux'
import { BASE_URL } from '../../constants'
import { FaRegMoon } from 'react-icons/fa'
import { LuSunMedium } from 'react-icons/lu'
import { useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { CiLogout } from 'react-icons/ci'
import { IoSettingsOutline } from 'react-icons/io5'

export const HeaderDropdown = () => {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const current = useSelector(selectCurrent)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  if (!current) return null
  const avatarSrc = BASE_URL + current?.avatarUrl
  const handleLogout = () => {
    dispatch(logout())
    localStorage.removeItem('token')
    navigate('/auth')
  }
  return (
    <Dropdown className={`${theme}`} radius='sm'>
      <DropdownTrigger className='cursor-pointer'>
        <Avatar radius='full' isBordered src={avatarSrc} />
      </DropdownTrigger>
      <DropdownMenu
        aria-label='Custom item styles'
        className='p-3'
        itemClasses={{
          base: [
            'rounded-md',
            'text-default-500',
            'transition-opacity',
            'data-[hover=true]:text-foreground',
            'data-[hover=true]:bg-default-100',
            'dark:data-[hover=true]:bg-default-50',
            'data-[selectable=true]:focus:bg-default-50',
            'data-[pressed=true]:opacity-70',
            'data-[focus-visible=true]:ring-default-500',
          ],
        }}
      >
        <DropdownSection showDivider aria-label='Profile & Actions'>
          <DropdownItem
            onClick={() => navigate(`users/${current.id}`)}
            key='profile'
            className='h-14 gap-2 opacity-100 cursor-pointer'
          >
            <User
              avatarProps={{
                size: 'sm',
                src: avatarSrc,
              }}
              classNames={{
                name: 'text-default-600',
                description: 'text-default-500',
              }}
              description={current.email}
              name={current.name}
            />
          </DropdownItem>
          <DropdownItem key='settings' startContent={<IoSettingsOutline />}>
            Settings
          </DropdownItem>
        </DropdownSection>

        <DropdownItem key='theme' isReadOnly>
          <span
            onClick={toggleTheme}
            className='lg:flex cursor-pointer flex items-center gap-2'
          >
            {theme === 'light' ? (
              <FaRegMoon className='max-md:max-w-[20px]' />
            ) : (
              <LuSunMedium className='max-md:max-w-[20px]' />
            )}
            Theme
          </span>
        </DropdownItem>
        <DropdownItem
          key='logout'
          onPress={handleLogout}
          startContent={<CiLogout />}
        >
          <span>Log out</span>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
}
