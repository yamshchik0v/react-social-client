import {
  CardBody,
  CardFooter,
  CardHeader,
  Card as HeroUICard,
  Spinner,
} from '@heroui/react'
import { useState, type FC } from 'react'
import {
  useLikeDeleteMutation,
  useLikePostMutation,
} from '../../app/services/likeApi'
import {
  useDeletePostMutation,
  useLazyGetAllPostsQuery,
  useLazyGetPostByIdQuery,
} from '../../app/services/postsApi'
import { useDeleteCommentMutation } from '../../app/services/commentsApi'
import { Link, useNavigate } from 'react-router'
import { selectCurrent } from '../../features/user/userSlice'
import { useSelector } from 'react-redux'
import { User } from '../user'
import { formatToClientDate } from '../../app/utils/format-to-client-date'
import { RiDeleteBinLine } from 'react-icons/ri'
import { Typography } from '../typography'
import { MetaInfo } from '../meta-info'
import { FcDislike } from 'react-icons/fc'
import { MdOutlineFavoriteBorder } from 'react-icons/md'
import { FaRegComment } from 'react-icons/fa'
import { ErrorMessage } from '../error-message'
import { hasErrorField } from '../../app/utils/has-error-field'

interface CardProps {
  avatarUrl: string
  postId?: string
  name: string
  authorId: string
  content: string
  commentId?: string
  likesCount?: number
  commentsCount?: number
  createdAt?: Date
  id?: string
  cardFor: 'comment' | 'post' | 'current-post'
  likedByUser?: boolean
}

export const Card: FC<CardProps> = ({
  avatarUrl = '',
  name = '',
  authorId = '',
  content = '',
  commentId = '',
  likesCount = 0,
  commentsCount = 0,
  createdAt,
  id = '',
  cardFor = 'post',
  likedByUser = false,
}) => {
  const [likePost] = useLikePostMutation()
  const [likeDelete] = useLikeDeleteMutation()
  const [triggerGetAllPosts] = useLazyGetAllPostsQuery()
  const [triggerGetPostById] = useLazyGetPostByIdQuery()
  const [deletePost, deletePostStatus] = useDeletePostMutation()
  const [deleteComment, deleteCommentStatus] = useDeleteCommentMutation()
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const currentUser = useSelector(selectCurrent)

  const refetchPosts = async () => {
    switch (cardFor) {
      case 'post':
        await triggerGetAllPosts().unwrap()
        break
      case 'current-post':
        await triggerGetPostById(id).unwrap()
        await triggerGetAllPosts().unwrap()
        break
      case 'comment':
        await triggerGetPostById(id).unwrap()
        break
      default:
        throw new Error('Invalid argument "cardFor"')
    }
  }

  const handleDelete = async () => {
    try {
      switch (cardFor) {
        case 'post':
          await deletePost(id).unwrap()
          await refetchPosts()
          break
        case 'current-post':
          await deletePost(id).unwrap()
          navigate('/')
          break
        case 'comment':
          await deleteComment(commentId).unwrap()
          await refetchPosts()
          break
        default:
          throw new Error('Invalid argument "cardFor"')
      }
    } catch (error) {
      if (hasErrorField(error)) setError(error.data.error)
      else setError(error as string)
    }
  }

  const handleLike = async () => {
    try {
      if (likedByUser) await likeDelete(id).unwrap()
      else await likePost({ postId: id }).unwrap()
      await refetchPosts()
    } catch (error) {
      if (hasErrorField(error)) setError(error.data.error)
      else setError(error as string)
    }
  }

  return (
    <HeroUICard className='mb-5'>
      <CardHeader className='justify-between items-center bg-transparent'>
        <Link to={`/users/${authorId}`}>
          <User
            name={name}
            description={createdAt && formatToClientDate(createdAt)}
            avatarUrl={avatarUrl}
            className='text-small font-semibold leading-none text-default-600'
          />
        </Link>
        {authorId === currentUser?.id && (
          <div className='cursor-pointer' onClick={handleDelete}>
            {deletePostStatus.isLoading || deleteCommentStatus.isLoading ? (
              <Spinner size='sm' />
            ) : (
              <RiDeleteBinLine />
            )}
          </div>
        )}
      </CardHeader>
      <CardBody className='px-3 py-2 mb-2'>
        <Typography>{content}</Typography>
      </CardBody>
      {cardFor !== 'comment' && (
        <CardFooter className='gap-3'>
          <div className='flex gap-5 items-center'>
            <div onClick={handleLike}>
              <MetaInfo
                count={likesCount}
                Icon={likedByUser ? FcDislike : MdOutlineFavoriteBorder}
              />
            </div>
            {cardFor === 'post' ? (
              <Link to={`post/${id}`}>
                <MetaInfo count={commentsCount} Icon={FaRegComment} />
              </Link>
            ) : (
              <MetaInfo count={commentsCount} Icon={FaRegComment} />
            )}
          </div>
          <ErrorMessage error={error} />
        </CardFooter>
      )}
    </HeroUICard>
  )
}
