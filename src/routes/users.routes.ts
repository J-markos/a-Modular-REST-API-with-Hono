import { Hono } from 'hono'
import { UserService } from '../services/users.service'

const usersRoutes = new Hono()

usersRoutes.get('/', async (c) => {
  const users = await UserService.getAllUsers()
  return c.json(users)
})

usersRoutes.get('/:id', async (c) => {
  const id = parseInt(c.req.param('id'), 10)
  const user = await UserService.getUserById(id)
  if (!user) return c.json({ error: 'User not found' }, 404)
  return c.json(user)
})

usersRoutes.post('/', async (c) => {
  const body = await c.req.json()
  try {
    const user = await UserService.createUser(body)
    return c.json(user, 201)
  } catch (error) {
    return c.json({ error: 'Failed to create user' }, 400)
  }
})

usersRoutes.get('/:id/posts', async (c) => {
  const id = parseInt(c.req.param('id'), 10)
  const posts = await UserService.getUserPosts(id)
  return c.json(posts)
})

export { usersRoutes }
