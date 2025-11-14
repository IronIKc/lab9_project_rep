import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private prisma: PrismaService, 
  ) {}

  async register(registerDto: RegisterDto) {
  const { username, email, password } = registerDto;
    const existing = await this.usersService.findByUsername(username);
    if (existing) {
      throw new ConflictException('Пользователь с таким username уже существует');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    return this.prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        roles: {
          connect: [{ name: 'user' }], 
        },
      },
      include: { roles: true },
    });
  }

  async validateUser(username: string, password: string) {
    const user = await this.usersService.findByUsername(username);
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { 
      username: user.username, 
      sub: user.id, 
      roles: user.roles.map(role => role.name) 
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}