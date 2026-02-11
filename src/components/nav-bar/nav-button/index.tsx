import { type ReactNode, type JSX, type FC } from 'react'
import { Button } from '../../button'
import { Link } from 'react-router'

interface NavButtonProps {
  children: ReactNode
  icon: JSX.Element
  href: string
  size?: 'lg' | 'sm' | 'md' | undefined
}

export const NavButton: FC<NavButtonProps> = ({
  children,
  icon,
  href,
  size,
}) => {
  return (
    <Link to={href}>
      <Button
        className='flex justify-start text-l shrink w-full'
        icon={icon}
        size={size}
      >
        {children}
      </Button>
    </Link>
  )
}
