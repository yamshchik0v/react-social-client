import { useParams } from 'react-router'
import { useGetPostByIdQuery } from '../../app/services/postsApi'
import { Card } from '../../components/card'
import { GoBack } from '../../components/go-back'
import { CreateComment } from '../../components/create-comment'
import { Spinner } from '@heroui/react'

export const CurrentPost = () => {
  const params = useParams<{ id: string }>()
  const { data } = useGetPostByIdQuery(params?.id ?? '')

  if (!data) {
    return (
      <div className='w-full flex items-start justify-center'>
        <Spinner size='md' />
      </div>
    )
  }

  const {
    id,
    content,
    author,
    authorId,
    likes,
    comments,
    likedByUser,
    createdAt,
  } = data
  return (
    <>
      <GoBack />
      <Card
        cardFor='current-post'
        avatarUrl={author.avatarUrl ?? ''}
        content={content}
        name={author.name ?? ''}
        likesCount={likes.length}
        commentsCount={comments.length}
        authorId={authorId}
        id={id}
        likedByUser={likedByUser}
        createdAt={createdAt}
      />
      <section className='mt-10'>
        <CreateComment />
      </section>
      <section className='mt-10'>
        {data.comments
          ? data.comments.map(comment => (
              <Card
                cardFor='comment'
                key={comment.id}
                avatarUrl={comment.user.avatarUrl ?? ''}
                content={comment.content}
                name={comment.user.name ?? ''}
                authorId={comment.userId}
                commentId={comment.id}
                id={id}
              />
            ))
          : null}
      </section>
    </>
  )
}
