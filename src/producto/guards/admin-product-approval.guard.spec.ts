import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { jest } from '@jest/globals';
import { Test } from '@nestjs/testing';
import { AuthService } from '../../auth/auth.service';
import { AdminProductApprovalGuard } from './admin-product-approval.guard';

describe('AdminProductApprovalGuard', () => {
  const authService = { login: jest.fn() };
  let guard: AdminProductApprovalGuard;

  beforeEach(async () => {
    jest.clearAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        AdminProductApprovalGuard,
        { provide: AuthService, useValue: authService },
      ],
    }).compile();
    guard = moduleRef.get(AdminProductApprovalGuard);
  });

  function contextFor(role: string, headers: Record<string, string> = {}): ExecutionContext {
    const request = {
      user: { role: { nombre: role } },
      headers,
      ip: '127.0.0.1',
    };
    return {
      switchToHttp: () => ({ getRequest: () => request }),
    } as unknown as ExecutionContext;
  }

  it('allows administrators without a second password prompt', async () => {
    await expect(guard.canActivate(contextFor('admin'))).resolves.toBe(true);
    expect(authService.login).not.toHaveBeenCalled();
  });

  it('requires administrator credentials for employee changes', async () => {
    await expect(guard.canActivate(contextFor('empleado'))).rejects.toThrow(ForbiddenException);
    expect(authService.login).not.toHaveBeenCalled();
  });

  it('accepts employee changes only when the supplied credentials belong to an admin', async () => {
    authService.login.mockResolvedValue({ user: { role: 'admin' }, token: 'unused' });

    await expect(guard.canActivate(contextFor('empleado', {
      'x-admin-email': 'admin@example.com',
      'x-admin-password': 'AdminPass9!',
    }))).resolves.toBe(true);
    expect(authService.login).toHaveBeenCalledWith(
      { email: 'admin@example.com', password: 'AdminPass9!' },
      '127.0.0.1',
    );
  });

  it('rejects credentials that authenticate as a non-admin', async () => {
    authService.login.mockResolvedValue({ user: { role: 'cliente' }, token: 'unused' });

    await expect(guard.canActivate(contextFor('empleado', {
      'x-admin-email': 'cliente@example.com',
      'x-admin-password': 'ClientPass9!',
    }))).rejects.toThrow(ForbiddenException);
  });
});
