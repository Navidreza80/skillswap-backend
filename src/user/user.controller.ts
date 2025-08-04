import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { UserService } from './user.service';

const prisma = new PrismaClient()

@Controller('user')
export class UserController {
    constructor(private authService: UserService) { }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    me(@Req() req) {
        return this.authService.findById(req.user.userId);
    }
}
