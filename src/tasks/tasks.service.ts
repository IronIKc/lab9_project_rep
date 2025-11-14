import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  getAllTasks() {
    return this.prisma.task.findMany({ include: { user: true } });
  }

  getTaskById(id: number) {
    return this.prisma.task.findUnique({ where: { id }, include: { user: true } });
  }

  createForUser(userId: number, createTaskDto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        ...createTaskDto,
        user: { connect: { id: userId } },
      },
      include: { user: true },
    });
  }

    updateTask(id: number, updateTaskDto: UpdateTaskDto) {
    return this.prisma.task.update({
      where: { id },
      data: updateTaskDto,
      include: { user: true },
    });
  }

  deleteTask(id: number) {
    return this.prisma.task.delete({ where: { id } });
  }

  findAllByUser(userId: number) {
    return this.prisma.task.findMany({
      where: { userId },
      include: { user: true },
    });
  }

  findOneWithUser(id: number) {
    return this.prisma.task.findUnique({
      where: { id },
      include: { user: true },
    });
  }
}