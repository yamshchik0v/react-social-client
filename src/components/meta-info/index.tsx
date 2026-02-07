import { type FC } from 'react'
import type { IconType } from 'react-icons'

interface MetaInfoProps {
  count: number
  Icon: IconType
}

export const MetaInfo: FC<MetaInfoProps> = ({ count, Icon }) => {
  return (
    <div className='flex flex-row gap-2 items-center cursor-pointer px-2'>
      {count > 0 && (
        <p className='font-semibold text-default-400 text-l'>{count}</p>
      )}
      <p className='text-default-400 text-xl hover:text-2xl ease-in duration-100'>
        <Icon />
      </p>
    </div>
  )
}
