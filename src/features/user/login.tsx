import { useState, type FC } from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '../../components/input'
import { Button, Link } from '@heroui/react'
import {
  useLazyCurrentQuery,
  useLoginMutation,
} from '../../app/services/userApi'
import { useNavigate } from 'react-router'
import { hasErrorField } from '../../app/utils/has-error-field'
import { ErrorMessage } from '../../components/error-message'

interface ILoginFields {
  email: string
  password: string
}

interface LoginProps {
  setSelected: (value: string) => void
}
export const Login: FC<LoginProps> = ({ setSelected }) => {
  const {
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm<ILoginFields>({
    mode: 'onChange',
    reValidateMode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const [login, { isLoading }] = useLoginMutation()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [triggerCurrentQuery] = useLazyCurrentQuery()

  const onSubmit = async (data: ILoginFields) => {
    try {
      await login(data).unwrap()
      await triggerCurrentQuery()
      navigate('/')
    } catch (error) {
      if (hasErrorField(error)) {
        setError(error.data.error)
      }
    }
  }

  return (
    <form className='flex flex-col gap-4' onSubmit={handleSubmit(onSubmit)}>
      <Input
        control={control}
        name='email'
        label='Email'
        type='email'
        required='Required field'
      />
      <Input
        control={control}
        name='password'
        label='Password'
        type='password'
        required='Required field'
      />
      <ErrorMessage error={error} />
      <p className='text-center text-small'>
        Have no accout?{' '}
        <Link
          size='sm'
          className='cursor-pointer'
          onPress={() => setSelected('sign-up')}
        >
          Register
        </Link>
      </p>
      <div className='flex gap-2 justify-end'>
        <Button fullWidth color='primary' type='submit' isLoading={isLoading}>
          Log In
        </Button>
      </div>
    </form>
  )
}
