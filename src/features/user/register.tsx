import { useState, type FC } from 'react'
import { Input } from '../../components/input'
import { Button, Link } from '@heroui/react'
import { useForm } from 'react-hook-form'
import { useRegisterMutation } from '../../app/services/userApi'
import { ErrorMessage } from '../../components/error-message'
import { hasErrorField } from '../../app/utils/has-error-field'

interface IRegisterFields {
  email: string
  password: string
  name: string
}

interface RegisterProps {
  setSelected: (value: string) => void
}

export const Register: FC<RegisterProps> = ({ setSelected }) => {
  const {
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm<IRegisterFields>({
    mode: 'onChange',
    reValidateMode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })
  const [register, { isLoading }] = useRegisterMutation()
  const [error, setError] = useState('')

  const onSubmit = async (data: IRegisterFields) => {
    try {
      await register(data).unwrap()

      setSelected('login')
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
        name='name'
        label='User Name'
        type='text'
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
        Already have an account?{' '}
        <Link
          size='sm'
          className='cursor-pointer'
          onPress={() => setSelected('login')}
        >
          Log In
        </Link>
      </p>
      <div className='flex gap-2 justify-end'>
        <Button fullWidth color='primary' type='submit' isLoading={isLoading}>
          Register
        </Button>
      </div>
    </form>
  )
}
