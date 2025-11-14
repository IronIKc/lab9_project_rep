import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';

export class CreateUserDto {
  username: string;
  email: string;
}

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  
}