import { Injectable } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma';

const prisma = new PrismaClient();

@Injectable()
export class UserService {
    async findByEmail(email: string) {
        return prisma.user.findUnique({ where: { email } });
    }

    async findById(userId: string) {
        return prisma.user.findUnique({ where: { id: userId } });
    }

    async create(data: { email: string; password: string; name: string }) {
        return prisma.user.create({ data });
    }
}
