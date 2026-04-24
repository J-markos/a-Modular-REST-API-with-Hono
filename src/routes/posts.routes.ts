import { Hono } from 'hono'
import { PostService } from '../services/posts.service'

const postsRoutes = new Hono()

postsRoutes.get('/', async (c) => {
  const posts = await PostService.getAllPosts()
  return c.json(posts)
})

postsRoutes.get('/:id', async (c) => {
  const id = parseInt(c.req.param('id'), 10)
  const post = await PostService.getPostById(id)
  if (!post) return c.json({ error: 'Post not found' }, 404)
  return c.json(post)
})

postsRoutes.post('/', async (c) => {
  const body = await c.req.json()
  try {
    const post = await PostService.createPost(body)
    return c.json(post, 201)
  } catch (error) {
    return c.json({ error: 'Failed to create post. Validate authorId.' }, 400)
  }
})

postsRoutes.get('/:id/comments', async (c) => {
  const id = parseInt(c.req.param('id'), 10)
  const comments = await PostService.getPostComments(id)
  return c.json(comments)
})

export { postsRoutes }
