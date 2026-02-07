import { useLazyGetPostByIdQuery } from '../../app/services/postsApi'
import { Controller, useForm } from 'react-hook-form'
import { Button, Textarea } from '@heroui/react'
import { ErrorMessage } from '../error-message'
import { IoMdCreate } from 'react-icons/io'
import { useParams } from 'react-router'
import { useCreateCommentMutation } from '../../app/services/commentsApi'
interface IFormData {
  comment: string
}
export const CreateComment = () => {
  const { id } = useParams<{ id: string }>()
  const [createComment] = useCreateCommentMutation()
  const [getPostById] = useLazyGetPostByIdQuery()

  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm<IFormData>()

  const error = errors?.comment?.message as string

  const onSubmit = async (data: IFormData) => {
    try {
      if (id) {
        await createComment({ content: data.comment, postId: id }).unwrap()
        setValue('comment', '')
        await getPostById(id).unwrap()
      }
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <form className='grow' onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name='comment'
        control={control}
        defaultValue=''
        rules={{ required: 'Field is required' }}
        render={({ field }) => (
          <Textarea
            {...field}
            labelPlacement='outside'
            placeholder='Add comment'
            className='mb-5'
          />
        )}
      />
      {errors && <ErrorMessage error={error} />}
      <Button
        color='primary'
        className='flex-end'
        endContent={<IoMdCreate />}
        type='submit'
      >
        Reply
      </Button>
    </form>
  )
}
