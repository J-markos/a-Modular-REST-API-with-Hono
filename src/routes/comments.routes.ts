import { Hono } from 'hono'
import { CommentService } from '../services/comments.service'

const commentsRoutes = new Hono()

commentsRoutes.get('/', async (c) => {
  const comments = await CommentService.getAllComments()
  return c.json(comments)
})

commentsRoutes.post('/', async (c) => {
  const body = await c.req.json()
  try {
    const comment = await CommentService.createComment(body)
    return c.json(comment, 201)
  } catch (error) {
    return c.json({ error: 'Failed to create comment. Validate postId.' }, 400)
  }
})

export { commentsRoutes }
