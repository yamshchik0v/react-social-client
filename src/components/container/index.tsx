import React, { type FC, type ReactElement } from 'react'

interface ContainerProps {
  children: ReactElement[] | ReactElement
}

export const Container: FC<ContainerProps> = ({ children }) => {
  return (
    <section className='flex max-md:max-w-xl max-w-3xl mx-auto mt-10 max-md:mt-5 max-md:flex-col relative'>
      {children}
    </section>
  )
}
