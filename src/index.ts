import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { usersRoutes } from './routes/users.routes'
import { postsRoutes } from './routes/posts.routes'
import { commentsRoutes } from './routes/comments.routes'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Welcome to the Modular Hono REST API')
})

// Modular Sub-routing
app.route('/users', usersRoutes)
app.route('/posts', postsRoutes)
app.route('/comments', commentsRoutes)

const port = 3000
console.log(`Server is running on port ${port}`)

serve({
  fetch: app.fetch,
  port
})
