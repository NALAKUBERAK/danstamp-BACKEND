import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity('password_reset_token')
export class PasswordResetToken {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_usuario' })
  user: Relation<User>;

  @Column({ type: 'char', length: 64, unique: true })
  token_hash: string;

  @Column({ type: 'enum', enum: ['code', 'grant'], default: 'code' })
  token_type: 'code' | 'grant';

  @Column({ type: 'datetime' })
  expires_at: Date;

  @Column({ type: 'tinyint', unsigned: true, default: 0 })
  attempts: number;

  @Column({ type: 'datetime', nullable: true })
  verified_at: Date | null;

  @CreateDateColumn({ type: 'datetime' })
  created_at: Date;
}
