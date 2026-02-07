import { useContext, useState, type ChangeEvent, type FC } from 'react'
import type { User } from '../../app/types'
import ThemeContext from '../theme-provider/theme-context'
import { useUpdateUserMutation } from '../../app/services/userApi'
import { useParams } from 'react-router'
import { Controller, useForm } from 'react-hook-form'
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Textarea,
} from '@heroui/react'
import { Input } from '../input'
import { MdOutlineEmail } from 'react-icons/md'
import { ErrorMessage } from '../error-message'
import { hasErrorField } from '../../app/utils/has-error-field'

interface EditProfileProps {
  isOpen: boolean
  onClose: () => void
  user?: User
}

export const EditProfile: FC<EditProfileProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  const { theme } = useContext(ThemeContext)
  const [updateUser, { isLoading }] = useUpdateUserMutation()
  const [error, setError] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>()
  const { id } = useParams<{ id: string }>()

  const { handleSubmit, control } = useForm<User>({
    mode: 'onChange',
    reValidateMode: 'onBlur',
    defaultValues: {
      email: user?.email,
      name: user?.name,
      dateOfBirth: user?.dateOfBirth,
      bio: user?.bio,
      location: user?.location,
    },
  })

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files !== null) {
      setSelectedFile(e.target.files[0])
    }
  }
  const onSubmit = async (data: User) => {
    console.log(data)
    if (id) {
      try {
        const formData = new FormData()
        if (data.name) formData.append('name', data.name)
        if (data.email && data.email !== user?.email)
          formData.append('email', data.email)
        if (data.dateOfBirth)
          formData.append(
            'dateOfBirth',
            new Date(data.dateOfBirth).toISOString()
          )
        if (data.bio) formData.append('bio', data.bio)
        if (data.location) formData.append('location', data.location)
        if (selectedFile) formData.append('avatar', selectedFile)

        await updateUser({ userData: formData, id }).unwrap()
        onClose()
      } catch (error) {
        if (hasErrorField(error)) {
          setError(error.data.error)
        }
      }
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className={`${theme} text-foreground`}
    >
      <ModalContent>
        {onClose => (
          <>
            <ModalHeader className='flex flex-col gap-1'>
              Edit Profile
            </ModalHeader>
            <ModalBody>
              <form
                className='flex flex-col gap-4'
                onSubmit={handleSubmit(onSubmit)}
              >
                <Input
                  control={control}
                  name='email'
                  label='Email'
                  type='email'
                  endContent={<MdOutlineEmail />}
                />
                <Input control={control} name='name' label='Name' type='text' />
                <input
                  type='file'
                  name='avatarUrl'
                  className='border-1 border-default-300 rounded-xl p-3'
                  onChange={handleFileChange}
                />
                <Input
                  control={control}
                  name='dateOfBirth'
                  label='Date of Birth'
                  type='date'
                  placeholder='Date of Birth'
                />
                <Controller
                  control={control}
                  name='bio'
                  render={({ field }) => (
                    <Textarea
                      label='Bio'
                      value={field.value || ''}
                      onChange={val => field.onChange(val)}
                      onBlur={field.onBlur}
                      rows={4}
                      placeholder='Tell something about you'
                    />
                  )}
                />
                <Input
                  control={control}
                  name='location'
                  label='Location'
                  type='text'
                />
                <ErrorMessage error={error} />
                <div className='flex gap-2 justify-end'>
                  <Button
                    fullWidth={true}
                    color='primary'
                    type='submit'
                    isLoading={isLoading}
                  >
                    Update profile
                  </Button>
                </div>
              </form>
            </ModalBody>
            <ModalFooter className='py-2'>
              <Button color='danger' variant='light' onPress={() => onClose()}>
                Close
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  )
}
