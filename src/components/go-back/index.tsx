import { Button } from '@heroui/react'
import type { FC } from 'react'
import { IoIosArrowBack } from 'react-icons/io'
import { useNavigate } from 'react-router'

interface GoBackProps {
  marginBottom?: boolean
}
export const GoBack: FC<GoBackProps> = ({ marginBottom = true }) => {
  const navigate = useNavigate()

  const handleGoBack = () => {
    navigate(-1)
  }
  return (
    <Button
      variant='bordered'
      className={`text-default-800 flex items-center gap-[3px] cursor-pointer ${
        marginBottom ? 'mb-10' : ''
      }`}
      onPress={handleGoBack}
    >
      <IoIosArrowBack /> Back
    </Button>
  )
}
