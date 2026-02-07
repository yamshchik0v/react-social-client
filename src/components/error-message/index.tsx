import { type FC } from 'react'

interface ErrorMessageProps {
  error: string
}

export const ErrorMessage: FC<ErrorMessageProps> = ({ error = '' }) => {
  return error && <p className='text-red-400 mt-2 mb-5 text-small'>{error}</p>
}
