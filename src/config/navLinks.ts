import { BsPostcard } from 'react-icons/bs'
import { FaUsers } from 'react-icons/fa'
import { FiUsers } from 'react-icons/fi'
import { IoIosPeople } from 'react-icons/io'
import type { IconType } from 'react-icons'

export interface NavLink {
  text: string
  href: string
  icon: IconType
}
export const navLinks: NavLink[] = [
  {
    text: 'Posts',
    href: '/',
    icon: BsPostcard,
  },
  {
    text: 'Users',
    href: '/users',
    icon: IoIosPeople,
  },
  {
    text: 'Following',
    href: '/following',
    icon: FiUsers,
  },
  {
    text: 'Followers',
    href: '/followers',
    icon: FaUsers,
  },
]
