import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from '../../auth/auth.service';
import { RoleName } from '../../role/role.enum';
import { User } from '../../user/entities/user.entity';

type AuthenticatedRequest = Request & { user?: User };

@Injectable()
export class AdminProductApprovalGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const role = request.user?.role?.nombre;

    if (role === RoleName.ADMIN) return true;
    if (role !== RoleName.EMPLEADO) {
      throw new ForbiddenException('No tienes permisos para modificar productos');
    }

    const adminEmail = request.headers['x-admin-email'];
    const adminPassword = request.headers['x-admin-password'];
    if (
      typeof adminEmail !== 'string'
      || typeof adminPassword !== 'string'
      || !adminEmail.trim()
      || !adminPassword
    ) {
      throw new ForbiddenException('Se requiere autorización del administrador para esta acción');
    }

    const approval = await this.authService.login(
      { email: adminEmail, password: adminPassword },
      request.ip ?? 'unknown',
    );
    if (approval.user.role !== RoleName.ADMIN) {
      throw new ForbiddenException('Las credenciales deben pertenecer a un administrador');
    }

    return true;
  }
}
