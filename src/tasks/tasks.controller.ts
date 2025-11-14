import { Controller, Get, Post, Put, Delete, Body, Param, NotFoundException, Patch } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { ParseIntPipe } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';


@UseGuards(AuthGuard('jwt'))
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getAll() {
    return this.tasksService.getAllTasks();
  }

    @Delete(':id')
    @Roles('administrator') 
    @UseGuards(AuthGuard('jwt'), RolesGuard) 
    delete(@Param('id', ParseIntPipe) id: number) {
      const deleted = this.tasksService.deleteTask(id);
      if (!deleted) throw new NotFoundException('Task not found');
      return deleted;
  }

    @Get(':id')
    getById(@Param('id', ParseIntPipe) id: number) {
    const task = this.tasksService.getTaskById(id);
    if (!task) throw new NotFoundException('Task not found');
    return task;
    }

@Post('user/:userId')
createForUser(@Param('userId', ParseIntPipe) userId: number, @Body() dto: CreateTaskDto) {
  return this.tasksService.createForUser(userId, dto);
}

@Get('user/:userId')
findAllByUser(@Param('userId', ParseIntPipe) userId: number) {
  return this.tasksService.findAllByUser(userId);
}

@Patch(':id')
update(
  @Param('id', ParseIntPipe) id: number,
  @Body() updateTaskDto: UpdateTaskDto,
) {
  return this.tasksService.updateTask(id, updateTaskDto); 
}

  @Get(':id')
    getTask(@Param('id', ParseIntPipe) id: number) {
     return this.tasksService.getTaskById(id);
   }

@Get(':id/user')
findOneWithUser(@Param('id', ParseIntPipe) id: number) {
  return this.tasksService.findOneWithUser(id);
}

}
