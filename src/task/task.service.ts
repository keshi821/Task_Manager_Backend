import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
  ) {}

  create(dto: CreateTaskDto, userId: string): Promise<Task> {
    const task = this.taskRepo.create({ ...dto, user: { id: userId } });
    return this.taskRepo.save(task);
  }

  findAll(userId: string): Promise<Task[]> {
    return this.taskRepo.find({ where: { user: { id: userId }, isDeleted: false } });
  }

  findOne(id: string, userId: string): Promise<Task | null> {
    return this.taskRepo.find({ where: { id, user: { id: userId }, isDeleted: false } }).then(tasks => tasks[0] || null);
  }

  async update(id: string, userId: string, dto: UpdateTaskDto): Promise<Task | null> {
    const task = await this.findOne(id, userId);
    if (!task) return null;
    await this.taskRepo.update(id, dto);
    return this.findOne(id, userId);
  }

  async delete(id: string, userId: string, deleteReason: string): Promise<void> {
    const task = await this.findOne(id, userId);
    if (task) {
      await this.taskRepo.update(id, { isDeleted: true, deleteReason, deletedByUserId: userId });
    }
  }
}
