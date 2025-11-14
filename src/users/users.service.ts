import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()

export class UsersService {
  constructor(private prisma: PrismaService) {}

  create(username: string, email: string, password: string) {
  return this.prisma.user.create({
    data: { username, email, password },
    include: { roles: true },
  });
}

  async findByUsername(username: string) {
  return this.prisma.user.findUnique({
    where: { username },
    include: { roles: true }, 
  });
}
}

