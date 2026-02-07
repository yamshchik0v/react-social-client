import {
  useCreatePostMutation,
  useLazyGetAllPostsQuery,
} from '../../app/services/postsApi'
import { Controller, useForm } from 'react-hook-form'
import { Button, Textarea } from '@heroui/react'
import { ErrorMessage } from '../error-message'
import { IoMdCreate } from 'react-icons/io'
interface IFormData {
  post: string
}
export const CreatePost = () => {
  const [createPost] = useCreatePostMutation()
  const [triggerAllPosts] = useLazyGetAllPostsQuery()

  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm<IFormData>()

  const error = errors?.post?.message as string

  const onSubmit = async (data: IFormData) => {
    try {
      await createPost({ content: data.post }).unwrap()
      setValue('post', '')
      await triggerAllPosts().unwrap()
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <form className='grow' onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name='post'
        control={control}
        defaultValue=''
        rules={{ required: 'Field is required' }}
        render={({ field }) => (
          <Textarea
            {...field}
            labelPlacement='outside'
            placeholder='Share your thoughts 🧐'
            className='mb-5'
          />
        )}
      />
      {errors && <ErrorMessage error={error} />}
      <Button
        color='success'
        className='flex-end'
        endContent={<IoMdCreate />}
        type='submit'
      >
        Create Post
      </Button>
    </form>
  )
}
