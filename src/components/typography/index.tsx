import { type FC } from 'react'

interface TypographyProps {
  children: string
  size?: string
}

export const Typography: FC<TypographyProps> = ({
  children,
  size = 'text-l',
}) => {
  return <p className={`${size}`}> {children} </p>
}
