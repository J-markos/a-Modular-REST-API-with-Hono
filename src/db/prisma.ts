import { PrismaClient } from '@prisma/client'

// Instantiate a single Prisma client to be used across the entire application
export const prisma = new PrismaClient()
