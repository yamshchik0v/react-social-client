import React, { type FC } from 'react'

interface CountInfoProps {
  count: number
  title: string
}

export const CountInfo: FC<CountInfoProps> = ({ count, title }) => {
  return (
    <div className='flex flex-col items-center space-x-2 p-4'>
      <span className='font-semibold text-4xl'>{count}</span>
      <span>{title}</span>
    </div>
  )
}
