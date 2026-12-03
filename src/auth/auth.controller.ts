import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  HttpCode,
  HttpStatus,
  Patch,
  Delete,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { GetUser } from './decorators/get-user.decorator';
import { AuthResponse } from './interfaces/auth-response.interface';
import { User } from '../user/entities/user.entity';
import { UserService } from '../user/user.service';
import { UpdateProfileDto } from '../user/dto/update-profile.dto';
import { ChangePasswordDto } from '../user/dto/change-password.dto';
import { RequestPasswordResetDto } from './dto/request-password-reset.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { VerifyPasswordResetCodeDto } from './dto/verify-password-reset-code.dto';

interface AuthenticatedUserProfile {
  id_usuario: number;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: number;
  direccion: string;
  numero_documento: number;
  isActive: boolean;
  createdAt: Date;
  tipoDocumento: { id_tipo_documento: number; nombre: string };
  role: { id_role: number; nombre: string };
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  /**
   * POST /auth/register
   * Registrar un nuevo usuario (responde 201 Created)
   */
  @Post('register')
  register(
    @Body() registerDto: RegisterDto,
    @Req() req: Request,
  ): Promise<AuthResponse> {
    return this.authService.register(registerDto, req.ip ?? 'unknown');
  }

  /**
   * POST /auth/login
   * Iniciar sesión (responde 200 OK, no se crea ningún recurso)
   */
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginDto: LoginDto, @Req() req: Request): Promise<AuthResponse> {
    return this.authService.login(loginDto, req.ip ?? 'unknown');
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  requestPasswordReset(
    @Body() dto: RequestPasswordResetDto,
    @Req() req: Request,
  ): Promise<{ message: string }> {
    return this.authService.requestPasswordReset(dto.email, req.ip ?? 'unknown');
  }

  @Post('verify-reset-code')
  @HttpCode(HttpStatus.OK)
  verifyPasswordResetCode(
    @Body() dto: VerifyPasswordResetCodeDto,
    @Req() req: Request,
  ): Promise<{ token: string }> {
    return this.authService.verifyPasswordResetCode(
      dto.email,
      dto.code,
      req.ip ?? 'unknown',
    );
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.NO_CONTENT)
  resetPassword(@Body() dto: ResetPasswordDto): Promise<void> {
    return this.authService.resetPassword(dto);
  }

  /**
   * GET /auth/profile
   * Obtener perfil del usuario autenticado
   * Ruta protegida con JWT
   */
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@GetUser() user: User): Promise<{ user: AuthenticatedUserProfile }> {
    const profile = await this.userService.findProfileById(user.id_usuario);
    return {
      user: {
        id_usuario: profile.id_usuario,
        nombres: profile.nombres,
        apellidos: profile.apellidos,
        email: profile.email,
        telefono: profile.telefono,
        direccion: profile.direccion,
        numero_documento: profile.numero_documento,
        isActive: profile.isActive,
        createdAt: profile.createdAt,
        tipoDocumento: {
          id_tipo_documento: profile.tipoDocumento.id_tipo_documento,
          nombre: profile.tipoDocumento.nombre,
        },
        role: {
          id_role: profile.role.id_role,
          nombre: profile.role.nombre,
        },
      },
    };
  }

  @UseGuards(JwtAuthGuard)
  @Patch('profile')
  updateProfile(@GetUser() user: User, @Body() dto: UpdateProfileDto): Promise<User> {
    return this.userService.updateProfile(user.id_usuario, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('change-password')
  @HttpCode(HttpStatus.NO_CONTENT)
  changePassword(@GetUser() user: User, @Body() dto: ChangePasswordDto): Promise<void> {
    return this.userService.changePassword(user.id_usuario, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(): { message: string } {
    return { message: 'Sesión cerrada. Elimina el token JWT en el cliente.' };
  }

  @UseGuards(JwtAuthGuard)
  @Delete('account')
  @HttpCode(HttpStatus.NO_CONTENT)
  deactivateAccount(@GetUser() user: User): Promise<void> {
    return this.userService.deactivateAccount(user.id_usuario);
  }
}