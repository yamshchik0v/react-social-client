import { Button as HerouiButton } from '@heroui/react'
import { type FC, type JSX, type ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  icon?: JSX.Element
  className?: string
  type?: 'button' | 'submit' | 'reset'
  fullWidth?: boolean
  color?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'danger'
    | undefined
  isLoading?: boolean
  size?: 'lg' | 'sm' | 'md' | undefined
}

export const Button: FC<ButtonProps> = ({
  children,
  icon,
  className,
  type,
  fullWidth,
  color,
  isLoading,
  size,
}) => {
  return (
    <HerouiButton
      startContent={icon}
      className={className}
      type={type}
      fullWidth={fullWidth}
      color={color}
      size={size}
      variant='light'
      isLoading={isLoading}
    >
      {children}
    </HerouiButton>
  )
}
