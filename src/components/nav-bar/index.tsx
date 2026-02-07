import { NavButton } from './nav-button'
import { navLinks } from '../../config/navLinks'

export const Navbar = () => {
  return (
    <nav>
      <ul className='flex flex-col gap-4 max-md:flex-row'>
        {navLinks.map(item => (
          <li key={item.text} className='rounded-xl bg-default-100'>
            <NavButton href={item.href} icon={<item.icon />}>
              {item.text}
            </NavButton>
          </li>
        ))}
      </ul>
    </nav>
  )
}
