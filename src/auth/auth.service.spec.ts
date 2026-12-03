import { jest } from '@jest/globals';
import { createHmac } from 'crypto';
import type { ConfigService } from '@nestjs/config';
import type { JwtService } from '@nestjs/jwt';
import type { Repository } from 'typeorm';
import type { NotificationsService } from '../notifications/notifications.service';
import type { User } from '../user/entities/user.entity';
import type { UserService } from '../user/user.service';
import type { PasswordResetToken } from './entities/password-reset-token.entity';

jest.unstable_mockModule('../user/entities/user.entity', () => ({
  User: class User {},
}));
jest.unstable_mockModule('../user/user.service', () => ({
  UserService: class UserService {},
}));
jest.unstable_mockModule('../notifications/notifications.service', () => ({
  NotificationsService: class NotificationsService {},
}));

const { UnauthorizedException } = await import('@nestjs/common');
const { AuthService } = await import('./auth.service');

const jwtSecret = 'test-secret-for-password-reset';
const email = 'person@example.com';
const resetCode = '042891';

function hashCode(code: string, userId: number): string {
  return createHmac('sha256', jwtSecret)
    .update(`code:${userId}:${code}`)
    .digest('hex');
}

function createService(tokenRecord: PasswordResetToken | null) {
  const user = {
    id_usuario: 42,
    email,
    isActive: true,
  } as User;
  const tokenRepository = {
    findOne: jest.fn().mockResolvedValue(tokenRecord),
    save: jest.fn(async (record: PasswordResetToken) => record),
  };
  const manager = {
    getRepository: jest.fn(() => tokenRepository),
  };
  const resetTokenRepository = {
    manager: {
      transaction: jest.fn(async (callback: (manager: typeof manager) => Promise<unknown>) =>
        callback(manager)),
    },
  } as unknown as Repository<PasswordResetToken>;
  const userService = {
    findOneByEmail: jest.fn().mockResolvedValue(user),
  } as unknown as UserService;
  const configService = {
    getOrThrow: jest.fn().mockReturnValue(jwtSecret),
  } as unknown as ConfigService;
  const notificationsService = {} as NotificationsService;
  const service = new AuthService(
    userService,
    {} as JwtService,
    configService,
    notificationsService,
    resetTokenRepository,
  );

  return { service, tokenRepository, user };
}

describe('AuthService password reset code', () => {
  it('converts a valid code into a short-lived reset grant', async () => {
    const user = { id_usuario: 42, email, isActive: true } as User;
    const record = {
      id: 7,
      user,
      token_hash: hashCode(resetCode, user.id_usuario),
      token_type: 'code',
      expires_at: new Date(Date.now() + 10 * 60 * 1000),
      attempts: 0,
      verified_at: null,
      created_at: new Date(),
    } as PasswordResetToken;
    const { service, tokenRepository } = createService(record);

    const result = await service.verifyPasswordResetCode(email, resetCode, '127.0.0.1');

    expect(result.token).toEqual(expect.any(String));
    expect(result.token).not.toBe(record.token_hash);
    expect(record.token_type).toBe('grant');
    expect(record.verified_at).toBeInstanceOf(Date);
    expect(tokenRepository.save).toHaveBeenCalledWith(record);
  });

  it('counts an incorrect code attempt and rejects it', async () => {
    const user = { id_usuario: 42, email, isActive: true } as User;
    const record = {
      id: 7,
      user,
      token_hash: hashCode(resetCode, user.id_usuario),
      token_type: 'code',
      expires_at: new Date(Date.now() + 10 * 60 * 1000),
      attempts: 0,
      verified_at: null,
      created_at: new Date(),
    } as PasswordResetToken;
    const { service, tokenRepository } = createService(record);

    await expect(
      service.verifyPasswordResetCode(email, '000000', '127.0.0.1'),
    ).rejects.toBeInstanceOf(UnauthorizedException);

    expect(record.attempts).toBe(1);
    expect(record.token_type).toBe('code');
    expect(tokenRepository.save).toHaveBeenCalledWith(record);
  });

  it('rejects a missing or expired code without issuing a grant', async () => {
    const { service, tokenRepository } = createService(null);

    await expect(
      service.verifyPasswordResetCode(email, resetCode, '127.0.0.1'),
    ).rejects.toBeInstanceOf(UnauthorizedException);

    expect(tokenRepository.save).not.toHaveBeenCalled();
  });
});
