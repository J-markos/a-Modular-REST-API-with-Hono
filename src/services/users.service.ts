import { prisma } from '../db/prisma'

export class UserService {
  static async getAllUsers() {
    return prisma.user.findMany()
  }

  static async getUserById(id: number) {
    return prisma.user.findUnique({
      where: { id }
    })
  }

  static async createUser(data: { name: string; email: string }) {
    return prisma.user.create({
      data
    })
  }

  static async getUserPosts(id: number) {
    return prisma.post.findMany({
      where: { authorId: id }
    })
  }
}
