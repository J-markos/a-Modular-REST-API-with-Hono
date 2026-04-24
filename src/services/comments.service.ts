import { prisma } from '../db/prisma'

export class CommentService {
  static async getAllComments() {
    return prisma.comment.findMany({
      include: { post: true }
    })
  }

  static async createComment(data: { text: string; postId: number }) {
    return prisma.comment.create({
      data
    })
  }
}
