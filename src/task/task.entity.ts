import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../user/user.entity';

@Entity()
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ default: false })
  isCompleted: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @Column({ nullable: true, type: 'text' })
  deleteReason: string;

  @Column({ nullable: true })
  deletedByUserId: string;

  @ManyToOne(() => User, (user) => user.tasks)
  user: User;
}
