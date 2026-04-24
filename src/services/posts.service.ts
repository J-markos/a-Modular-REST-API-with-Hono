import { prisma } from '../db/prisma'

export class PostService {
  static async getAllPosts() {
    return prisma.post.findMany({
      include: { author: true }
    })
  }

  static async getPostById(id: number) {
    return prisma.post.findUnique({
      where: { id },
      include: { author: true }
    })
  }

  static async createPost(data: { title: string; content: string; authorId: number }) {
    return prisma.post.create({
      data
    })
  }

  static async getPostComments(postId: number) {
    return prisma.comment.findMany({
      where: { postId }
    })
  }
}
